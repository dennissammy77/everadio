import apiClient from "@/constants/apiClient";
import { Station } from "@/constants/types";
import { useRadioStore } from "@/store";
import { useAudioPlayer } from "expo-audio";
import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, Button, FlatList, Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Stations() {
  const [isLoading, setIsLoading] = useState(false);

  const stationsFromStore = useRadioStore(state => state.stations)
  const setStationsToStore = useRadioStore(state => state.setStations);
  const selectedStationFromStore = useRadioStore(state => state.selectedStation)
  const setSelectedStationFromStore = useRadioStore(state => state.setSelectedStation);
  const isPlayingFromStore = useRadioStore(state => state.isPlaying);
  const setIsPlayingFromStore = useRadioStore(state => state.setIsPlaying);

  const fetchStations = useCallback(async () => {
    try {
      setIsLoading(true);
      if (stationsFromStore && stationsFromStore?.length > 0) {
        return;
      }
      const response = await apiClient.get('http://de1.api.radio-browser.info/json/stations/bycountrycodeexact/KE');
      setStationsToStore(response);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStations();
  }, []);



  return (
    <SafeAreaView>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text>Stations</Text>
        {isLoading && <ActivityIndicator size="large" color="#0000ff" />}
        <Button title="Refresh" onPress={fetchStations} />
      </View>
      <FlatList
        data={stationsFromStore}
        renderItem={({ item }) => (
          <StationCard station={item} setSelectedStation={setSelectedStationFromStore} isPlaying={isPlayingFromStore} setIsPlaying={setIsPlayingFromStore} />
        )}
        keyExtractor={(item) => item.stationuuid}
      />

      {/* Mini Player */}

      {selectedStationFromStore && (
        <MiniPlayer station={selectedStationFromStore} isPlaying={isPlayingFromStore} setIsPlaying={setIsPlayingFromStore} />
      )}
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
    <TouchableOpacity onPress={() => handleSelectStation(station)} style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 10, paddingHorizontal: 10, gap: 10 }}>
      <Image source={{ uri: station.favicon }} style={{ width: 50, height: 50, resizeMode: 'cover', borderRadius: 10 }} />
      <View style={{ flex: 1, gap: 4 }}>
        <Text style={{ fontWeight: 'bold' }}>{station.name}</Text>
        <Text style={{ fontSize: 12, color: 'gray' }} numberOfLines={1}>{station.tags}</Text>
      </View>
    </TouchableOpacity>
  )
}

const MiniPlayer = ({ station, isPlaying, setIsPlaying }: { station: Station, isPlaying: boolean, setIsPlaying: (isPlaying: boolean) => void }) => {
  const audio = useAudioPlayer(station?.url_resolved || '');
  useEffect(() => {
    if (isPlaying) {
      audio.play();
    } else {
      audio.pause();
    }
  }, [station?.url_resolved, isPlaying]);

  const handlePlay = async () => {
    setIsPlaying(!isPlaying);
  }
  return (
    <View style={{ position: 'absolute', height: 100, bottom: 40, left: 10, right: 10, backgroundColor: 'black', padding: 20, borderRadius: 16, flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
      <Image source={{ uri: station?.favicon }} style={{ width: 50, height: 50 }} />
      <View style={{ flex: 1 }}>
        <Text style={{ color: 'white' }}>{station?.name}</Text>
        <Text style={{ color: 'white', fontSize: 12 }} numberOfLines={1}>{station?.tags}</Text>
        {isPlaying && <Text style={{ color: 'white', fontSize: 12 }}>Playing...</Text>}
      </View>
      <TouchableOpacity
        onPress={handlePlay}
        style={{ justifyContent: 'center', alignItems: 'center', backgroundColor: 'red', padding: 5, borderRadius: 16, width: 50, height: 50 }}
      >
        <Text style={{ color: 'white', fontSize: 12 }}>
          {isPlaying ? 'Pause' : 'Play'}
        </Text>
      </TouchableOpacity>
    </View>
  )
}