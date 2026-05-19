import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './screens/HomeScreen';
import QuizScreen from './screens/QuizScreen';

const Stack = createNativeStackNavigator()
export default function App() {
return (

    <NavigationContainer>

      <Stack.Navigator>
          <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: 'QUIZ APP ',
          }}
        />
         <Stack.Screen
          name="Career Quiz"
          component={QuizScreen}
        />
       </Stack.Navigator>

     </NavigationContainer>

  );
}

