import React from 'react';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import MainRoute from './src/Route/MainRoute';
import {StatusBar} from 'react-native';
import {TimerProvider} from './src/ReusableComponent/TimerContext';
import Colors from './src/Assets/Style/Color';
import {Provider} from 'react-redux';
import {store} from './src/Redux/Store/Store';

const App = () => {
  return (
    <Provider store={store}>
      <TimerProvider>
        <GestureHandlerRootView style={{flex: 1}}>
          <StatusBar
            barStyle="light-content"
            backgroundColor={Colors.grey_bg_Color}
          />
          <MainRoute />
        </GestureHandlerRootView>
      </TimerProvider>
    </Provider>
  );
};

export default App;
