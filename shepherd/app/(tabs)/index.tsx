import { StyleSheet } from 'react-native';

import EditScreenInfo from '@/components/EditScreenInfo';
import { Text, View} from '@/components/Themed';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TextInput ,Icon} from 'react-native-paper';
import { Image } from 'expo-image';

const loginImage : any= require('../../assets/images/login.png');


export default function TabOneScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>WELCOME BACK</Text>
        <View style={styles.imageContainer}>
          <Image
          source={loginImage}
          style ={styles.image}
        />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    width: '100%',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },
  input: {
    width: '80%',
    marginVertical: 20,
    fontSize: 16,
    color: '#aa2727ff',
  },
  header: {
    alignItems: 'center',
  },
  image: {
    width: 200,
    height: 200,
    marginVertical: 20,
  },
  imageContainer: {
    width: 200,
    height: 200,
  },
});
