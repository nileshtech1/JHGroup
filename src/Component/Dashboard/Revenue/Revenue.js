import React, { useState, useEffect } from 'react';
import { View, ScrollView } from 'react-native';
import Header from '../../../ReusableComponent/Header';
import Quotes from './Quotes';
import PaidInvoice from './PaidInvoice';
import UnpaidInvoice from './UnpaidInvoice';
import RevenueRevenueStyle from '../../../utils/Stylesheet/RevenueRevenueStyle';
import useRevenueData from './hooks/useRevenueData';
import RevenuePieChart from './Components/RevenuePieChart';
import RevenueBarChart from './Components/RevenueBarChart';
import RevenueTabs from './Components/RevenueTabs';

const Revenue = () => {
  const [activeTab, setActiveTab] = useState('Unpaid');
  const [localPieData, setLocalPieData] = useState([]);
  const [localBarData, setLocalBarData] = useState([]);
  const { pieData, barData } = useRevenueData();

  useEffect(() => {
    if (pieData && barData) {
      setLocalPieData(pieData);
      setLocalBarData(barData);
    }
  }, [pieData, barData]);
  

  const renderContent = () => {
    switch (activeTab) {
      case 'Quotes':
        return <Quotes />;
      case 'Paid':
        return <PaidInvoice />;
      case 'Unpaid':
        return <UnpaidInvoice />;
      default:
        return null;
    }
  };

  return (
    <View style={RevenueRevenueStyle.container}>
      <Header notificationIcon={true} backButton={true} />
      <ScrollView style={RevenueRevenueStyle.contentContainer} showsVerticalScrollIndicator={false}>
        <RevenuePieChart pieData={localPieData} />
        <RevenueBarChart barData={localBarData} />
        <RevenueTabs activeTab={activeTab} setActiveTab={setActiveTab} renderContent={renderContent} />
      </ScrollView>
    </View>
  );
};

export default Revenue;