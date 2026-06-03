import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, ScrollView, TextInput, FlatList, SectionList } from 'react-native';
import Clock from './clock';
import Movies from './Movies';
import { Button } from '@react-navigation/elements';
import { createStaticNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

function Home() {
  let data = [1, 2, 3, 4, 5];
  return (
    <ScrollView style={{ flex: 1, backgroundColor: "papayawhip" }}>
      <View style={styles.container}>
        <Text style={styles.bigText}>sdgfsdf!</Text>
        <Text style={{ color: "red" }}>Something</Text>
        <Button screen="Movies">Go to Movies</Button>
        <Clock />
        <Image
          source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
          style={{ width: 100, height: 100 }}
        />
        <Text>
          Label:
          <TextInput placeholder='Enter Data' style={{ width: "50%", borderWidth: 1, borderRadius: 5 }} />
        </Text>
        <FlatList data={data} renderItem={({ item }) => (
          <View style={{ backgroundColor: "green", padding: 5 }}>
            <Text style={{ color: "white" }}>{item}</Text>
          </View>
        )} />

        <SectionList style={{ height: 150 }} nestedScrollEnabled
          sections={[
            { title: 'D', data: ['Devin', 'Dan', 'Dominic'] },
            {
              title: 'J', data: ['Jackson', 'James', 'Jillian', 'Jimmy',
                'Joel', 'John', 'Julie']
            },
          ]}
          renderItem={({ item }) => <Text style={styles.item}>{item}</Text>}
          renderSectionHeader={({ section }) =>
            <Text style={styles.header}>{section.title}</Text>}
          keyExtractor={(item, index) => index}
        />


        <Image
          style={{
            width: 51,
            height: 51,
            resizeMode: 'contain',
          }}
          source={{
            uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAzCAYAAAA6oTAqAAAAEXRFWHRTb2Z0d2FyZQBwbmdjcnVzaEB1SfMAAABQSURBVGje7dSxCQBACARB+2/ab8BEeQNhFi6WSYzYLYudDQYGBgYGBgYGBgYGBgYGBgZmcvDqYGBgmhivGQYGBgYGBgYGBgYGBgYGBgbmQw+P/eMrC5UTVAAAAABJRU5ErkJggg==',
          }}
        />
        <View style={{ flex: 4, backgroundColor: "grey" }}>
          <Text style={styles.bigText}>Stuff</Text>
          <Text style={{ color: "white", padding: 10 }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis malesuada, neque a dapibus aliquam, lacus massa maximus arcu, ac volutpat urna lectus vitae est. Quisque egestas turpis nec urna egestas vestibulum. Ut efficitur laoreet enim et volutpat. Ut laoreet sagittis laoreet. Aliquam eget molestie mauris. Donec quis quam at felis mattis faucibus iaculis eget arcu. Proin cursus fermentum finibus.

            Sed auctor nulla nec nisi aliquet, eget ullamcorper purus fringilla. In porttitor nisi quis justo bibendum elementum. Nam at maximus sem. In vitae auctor erat. Sed venenatis sit amet sem quis vehicula. Fusce feugiat neque ut aliquet fringilla. Donec ut odio ut dolor faucibus efficitur. Donec a ex eu ligula ullamcorper eleifend eget at leo. Suspendisse efficitur risus in egestas porttitor. Aliquam a elit posuere, vehicula ipsum quis, sagittis magna. Vestibulum interdum eleifend augue, sit amet ornare augue accumsan in. Curabitur et dui auctor, dapibus nisi et, faucibus nunc. Donec mollis ligula consequat lacus facilisis luctus.

            Interdum et malesuada fames ac ante ipsum primis in faucibus. Aenean congue neque vestibulum neque convallis ornare. Curabitur in suscipit magna. Proin sodales, diam non lacinia facilisis, ligula massa blandit enim, ut aliquam mi odio interdum lectus. Donec eget elit blandit, convallis orci in, commodo augue. Morbi cursus, est eget accumsan blandit, libero mi vehicula ex, eu facilisis ex orci faucibus eros. Donec vitae lorem neque. Aenean feugiat felis et efficitur rutrum. Vivamus erat quam, pretium at dui ac, cursus scelerisque quam. In tempus tempus posuere.

            Vestibulum erat dolor, rutrum id magna ut, bibendum auctor lacus. Nunc pellentesque congue dui, sed suscipit diam sagittis id. Nam et ante nisl. Vivamus scelerisque ut ex vel euismod. Donec id aliquet magna. Aenean hendrerit dui quam, nec sollicitudin dui mollis vitae. In egestas eros turpis. Etiam semper mattis tellus. Nunc sit amet suscipit libero. Donec cursus, dolor nec sodales mattis, mauris lorem aliquam lorem, in dignissim turpis nibh ac urna. Aliquam erat volutpat. Sed dapibus tristique feugiat. Nunc interdum consequat lacus, vel convallis leo convallis non. Sed nec fermentum felis, eget ornare ligula.

            Proin porttitor dignissim justo, non varius odio mattis ut. Mauris efficitur sapien vitae risus vestibulum, nec condimentum dolor tristique. Proin semper aliquet dolor vel pretium. Pellentesque lorem nisl, varius nec nulla non, tristique feugiat orci. Nulla faucibus suscipit magna, et sodales ante accumsan sit amet. Fusce sodales bibendum aliquet. Aliquam vel gravida massa. Proin varius felis vel diam vehicula tincidunt. Donec semper sollicitudin est, at elementum nisl fringilla ac.
          </Text>

        </View>
        <StatusBar style="auto" />
      </View>
    </ScrollView>
  );
}

const RootStack = createNativeStackNavigator({
  screens: {
    Home: Home,
    Movies: Movies
  },
});

const Navigation = createStaticNavigation(RootStack);

export default function App() {
  return <Navigation />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'peachpuff'
  },
  bigText: {
    fontSize: 80
  },
  item: {
    backgroundColor: '#f9c2ff',
    padding: 5,
    marginVertical: 4,
  },
  header: {
    fontSize: 30,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 18,
  },
});
