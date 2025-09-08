import {View} from "react-native";
import MapView, {Marker} from 'react-native-maps';

export default function HomeScreen() {

    return <View className={'flex-1 bg-background'}>
        <MapView
            provider={'google'}
            style={{ flex: 1 }}
            initialRegion={{
                latitude: 39.9042,
                longitude: 116.4074,
                latitudeDelta: 0.0922,
                longitudeDelta: 0.0421,
            }}
            showsUserLocation={true}
            showsMyLocationButton={true}
            showsCompass={true}
            showsScale={true}
        >
            {/*<Marker*/}
            {/*    coordinate={{*/}
            {/*        latitude: 39.9042,*/}
            {/*        longitude: 116.4074,*/}
            {/*    }}*/}
            {/*    title="北京"*/}
            {/*    description="首都"*/}
            {/*/>*/}
        </MapView>
    </View>
}
