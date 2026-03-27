import React from 'react';
import {TouchableOpacity, Text} from 'react-native';
import DashboardStyle from '../../../utils/Stylesheet/DashboardStyle';

const DashboardButtons = ({handleStartButton, handleRefresh}) => {

   const onStartPress = () => {
    handleStartButton();
    handleRefresh();
  };
  
  return (
    <TouchableOpacity
      style={DashboardStyle.actionButton}
      activeOpacity={0.85}
      onPress={onStartPress}>
      <Text style={DashboardStyle.startButtonText}>Start Day</Text>
    </TouchableOpacity>
  );
};

export default DashboardButtons;
