import "@/global.css";
import { theme } from "@/theme";
import { Calendar1Icon, MapPin, Search } from "lucide-react-native";
import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, Image, ScrollView, StatusBar, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { debounce } from 'lodash';
import { fetchLocations, fetchWeatherForecast } from "../api/weather";
import { weatherImages } from "../constants/index";
import { getData, storeData } from "../utils/asyncStorage";


 
export default function App() {
  const [showSearch, toggleSearch] = useState(false);
  const [locations, setLocations] = useState<any[]>([]);
  const [weather, setWeather] = useState<any>({});
  const [loading, setLoading] = useState(true);

  const handleLocation = (location: any) => {
    console.log(location);
    setLocations([]);
    toggleSearch(false);
    setLoading(true);
    // Persist the city selection
    storeData('city', location?.name);
    // Call API
    fetchWeatherForecast({
      cityName: location?.name,
      days: 7
    }).then(data => {
      setWeather(data);
      setLoading(false);
      console.log('Forecast', data);
    });
    
  }
  const handleSearch = (value: any) => {
    if(value.length>2){
      // fetch the locations
      fetchLocations({cityName : value}).then(data => {
        setLocations(data);
        
      })
    }
    
    
    
  }
  const handleTextDebounce =  useCallback(debounce(handleSearch, 1200), []);

  const fetchMyWeatherData = async () => {
    const myCity = await getData('city');
    const cityName = myCity || 'London';
    fetchWeatherForecast({
      cityName,
      days: 7
    }).then(data => {
      setWeather(data);
      setLoading(false);
    });
  }

  useEffect(() => {
    fetchMyWeatherData();
  }, []);

  const {current, location} = weather;
  return (
    <View className="flex-1 relative">
      <StatusBar barStyle={"light-content"} />
      <Image blurRadius={70} source={require('../assets/images/bg.png')} className="absolute h-full w-full" />

      <SafeAreaView className="flex flex-1">
        {/* Search Section */}
        <View className="mx-4 relative z-50">
          <View 
            className="flex-row justify-end items-center rounded-full overflow-hidden" 
            style={{ backgroundColor: showSearch ? theme.bgWhite(0.2) : 'transparent' }}
          >
            {
              showSearch ? (
                <TextInput onChangeText={handleTextDebounce} placeholder="Search City" placeholderTextColor={'lightgray'} className="pl-6 flex-1 h-12 text-base  text-white"/>

              ) : null
            }
            <TouchableOpacity onPress={() => toggleSearch(!showSearch)} style= {{backgroundColor: showSearch ? 'transparent' : theme.bgWhite(0.2) }} className="rounded-full p-3 m-1 " >
              
              
              <Search size = {20} color="white" />
            </TouchableOpacity>
          </View>
          {
            locations.length>0 && showSearch? (
              <View className="absolute top-16 rounded-3xl w-full bg-gray-50">
                {
                  locations.map((location, index) => {
                    // 1. Changed outer wrapper to curly braces {} to allow variable declarations
                    let showBorder = index + 1 !== locations.length;
                    let borderClass = showBorder ? 'border-b border-gray-400' : ''; // Note: Tailwind uses 'border-b', not 'border-b-1'

                    return (
                      // 2. Added explicit return statement and fixed the template literal interpolation
                      <TouchableOpacity 
                      onPress={() => handleLocation(location)}
                        key={index} 
                        className={`flex-row items-center px-4 mb-1 p-3 ${borderClass}`}
                      >
                        <MapPin size={20} color="gray" />
                        {/* Added some left margin to space the text away from the pin icon */}
                        <Text className="ml-2 text-black">{location?.name}, {location?.country}</Text> 
                      </TouchableOpacity>
                    );
                  })
                }

              </View>

              
            ) : null
          }


        </View>

        {
          loading ? (
            <View className="flex-1 flex-row justify-center items-center">
              <ActivityIndicator size="large" color="white" />
            </View>
          ) : (
            <>
              {/* Forecast Section */}
              <View className="flex justify-around mb-6 mx-4 mt-20">
                <Text className="text-2xl text-center text-white font-bold py-4"> {location?.name}, <Text className="text-lg font-semibold text-gray-300"> {location?.country}</Text> </Text>
                {/* Weather Image */}
                <View className="flex-row justify-center">
                  <Image className="w-48 h-48" source={(weatherImages as any)[current?.condition?.text || 'other'] || weatherImages['other']}/>
                </View>
                {/* Degree Celcious */}
                <View className="space-y-2">
                  <Text className="text-white text-6xl font-bold text-center ml-5"> {current?.temp_c}&#176; </Text>
                  <Text className="text-white text-xl tracking-wider text-center py-6 "> {current?.condition?.text} </Text>
                </View>

                {/* Other Stats */}
                <View className="flex-row justify-between mx-4">
                  <View className="flex-row items-center space-x-2">
                    <Image source={require("../assets/icons/wind.png")} className="h-6 w-6"/>
                    <Text className="text-base text-white font-semibold"> {current?.wind_kph}km</Text>
                  </View>
                  <View className="flex-row items-center space-x-2">
                    <Image source={require("../assets/icons/drop.png")} className="h-6 w-6"/>
                    <Text className="text-base text-white font-semibold"> {current?.humidity}%</Text>
                  </View>
                  <View className="flex-row items-center space-x-2">
                    <Image source={require("../assets/icons/sun.png")} className="h-6 w-6"/>
                    <Text className="text-base text-white font-semibold"> {weather?.forecast?.forecastday?.[0]?.astro?.sunrise} </Text>
                  </View>
                </View>
              </View>

              {/* Other Forecast Section */}
              <View className="mb-2 space-y-3">
                <View className="flex-row items-center mx-5 space-x-2">
                  <Calendar1Icon size={20} color="white" />
                  <Text className="text-white text-base font-semibold ml-2 py-6">Daily Forecast</Text>
                </View>
                <ScrollView horizontal contentContainerStyle={{paddingHorizontal: 15}} showsHorizontalScrollIndicator={false}>
                  {
                    weather?.forecast?.forecastday?.map((item: any, index: number) => {
                      let date = new Date(item.date);
                      let options: Intl.DateTimeFormatOptions = { weekday: 'long' };
                      let dayName = date.toLocaleDateString('en-US', options);
                      dayName = dayName.split(',')[0];
                      return (
                        <View key={index} style={{ backgroundColor: theme.bgWhite(0.15) }} className="flex justify-center items-center w-24 rounded-3xl py-3 space-y-1 mr-4">
                          <Image source={(weatherImages as any)[item?.day?.condition?.text || 'other'] || weatherImages['other']} className="h-11 w-11"/>
                          <Text className="text-white text-xs">{dayName}</Text>
                          <Text className="text-white text-xl font-semibold">{item?.day?.avgtemp_c}&#176;C</Text>
                        </View>
                      )
                    })
                  }
                </ScrollView>
              </View>
            </>
          )
        }

      </SafeAreaView>
      
    </View>
  );
}