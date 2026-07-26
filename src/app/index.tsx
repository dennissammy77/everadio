import { Station } from "@/constants/types";
import { useRadioStore } from "@/store";
import Ionicons from "@expo/vector-icons/Ionicons";
import { ImageBackground } from "expo-image";
import { useCallback, useState } from "react";
import { ActivityIndicator, FlatList, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Stations() {
  const [isLoading, setIsLoading] = useState(false);

  const stationsFromStore = useRadioStore(state => state.stations)
  const setStationsToStore = useRadioStore(state => state.setStations);
  const selectedStationFromStore = useRadioStore(state => state.selectedStation)
  const setSelectedStationFromStore = useRadioStore(state => state.setSelectedStation);
  const isPlayingFromStore = useRadioStore(state => state.isPlaying);
  const setIsPlayingFromStore = useRadioStore(state => state.setIsPlaying);

  const savedStationsFromStore = useRadioStore(state => state.savedStations);

  return (
    <SafeAreaView style={{ padding: 10, position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <ScrollView contentContainerStyle={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
          <Text>Stations</Text>
          {isLoading && <ActivityIndicator size="large" color="#0000ff" />}
          {/* <Button title="Refresh" onPress={fetchStations} /> */}
        </View>

        <FlatList
          data={stationsFromStore}
          renderItem={({ item }) => (
            <StationCard station={item} setSelectedStation={setSelectedStationFromStore} isPlaying={isPlayingFromStore} setIsPlaying={setIsPlayingFromStore} />
          )}
          keyExtractor={(item) => item.stationuuid}
          horizontal
          contentContainerStyle={{ height: 250, display: 'flex', gap: 10, }}
          showsHorizontalScrollIndicator={false}
        />
        <View style={{ marginHorizontal: 10, marginBottom: -10 }}>
          <Text>Your favorite stations</Text>
        </View>
        <FlatList
          data={savedStationsFromStore}
          renderItem={({ item }) => (
            <StationCard station={item} setSelectedStation={setSelectedStationFromStore} isPlaying={isPlayingFromStore} setIsPlaying={setIsPlayingFromStore} />
          )}
          keyExtractor={(item) => item.stationuuid}
          horizontal
          contentContainerStyle={{ height: 250, display: 'flex', gap: 10, paddingHorizontal: 10 }}
          showsHorizontalScrollIndicator={false}
          centerContent={false}
          ListEmptyComponent={
            <View
              style={{ width: 200, height: 200, marginTop: 20, overflow: 'hidden', borderRadius: 20, boxShadow: '0 0 10px rgba(221, 210, 210, 0.5)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name="add" size={48} color="#827676ff" />
              <Text>No Saved Stations</Text>
            </View>
          }
        />
      </ScrollView>
    </SafeAreaView>
  )
};

const StationCard = ({ station, setSelectedStation, isPlaying, setIsPlaying }: { station: Station, setSelectedStation: (station: Station) => void, isPlaying: boolean, setIsPlaying: (isPlaying: boolean) => void }) => {

  const handleSelectStation = useCallback((station: Station) => {
    setSelectedStation(station);
    if (!isPlaying) {
      setIsPlaying(true);
    }

  }, []);
  return (
    <TouchableOpacity
      onPress={() => handleSelectStation(station)}
      style={{ width: 200, height: 200, display: 'flex', gap: 10, marginVertical: 20, }}
    >
      <ImageBackground
        source={{ uri: station?.favicon }}
        // placeholder={station?.logo}
        contentFit="contain"
        style={{ width: 200, height: 200, overflow: 'hidden', borderRadius: 20, boxShadow: '0 0 10px rgba(130, 118, 118, 0.5)' }}
      >
        <View style={{ flex: 1, gap: 4, position: 'absolute', bottom: 0, left: 0, paddingHorizontal: 10, paddingVertical: 6, right: 0, backgroundColor: 'rgba(255, 250, 250, 0.2)', borderBottomLeftRadius: 20, borderBottomRightRadius: 20 }}>
          <Text style={{ fontWeight: 'bold', color: 'black' }}>{station.name}</Text>
          <Text style={{ fontSize: 12, color: 'black' }} numberOfLines={1}>{station.tags}</Text>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  )
}




