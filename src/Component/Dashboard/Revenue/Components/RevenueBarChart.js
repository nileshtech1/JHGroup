import React from 'react';
import {View, Text, Dimensions} from 'react-native';
import { BarChart } from 'react-native-gifted-charts';
import {Canvas, Rect, LinearGradient, Circle, vec} from '@shopify/react-native-skia';
import RevenueRevenueStyle from '../../../../utils/Stylesheet/RevenueRevenueStyle';
import Colors from '../../../../Assets/Style/Color';

const RevenueBarChart = ({barData}) => {
  const layout = Dimensions.get('window');
  const chartWidth = Math.max(260, Math.min(layout.width - 40, 520));
  const canvasHeight = 240;

  return (
    <>
      <View style={RevenueRevenueStyle.barContainer}>
        <View style={RevenueRevenueStyle.legendItem}>
          <View
            style={[
              RevenueRevenueStyle.legendDot,
              {backgroundColor: Colors.red_crayola_color},
            ]}
          />
          <Text style={RevenueRevenueStyle.text}>Previous Month</Text>
        </View>
        <View style={RevenueRevenueStyle.legendItem}>
          <View
            style={[
              RevenueRevenueStyle.legendDot,
              {backgroundColor: Colors.green_color},
            ]}
          />
          <Text style={RevenueRevenueStyle.text}>Current Month</Text>
        </View>
      </View>

      <View style={[RevenueRevenueStyle.chartCard, {width: chartWidth}]}>
        <Canvas style={RevenueRevenueStyle.chartCanvas}>
          <Rect x={0} y={0} width={chartWidth} height={canvasHeight}>
            <LinearGradient
              start={vec(0, 0)}
              end={vec(chartWidth, canvasHeight)}
              colors={['transparent', 'transparent']}
            />
          </Rect>
        </Canvas>
        <View style={RevenueRevenueStyle.barChartContent}>
          <BarChart
            data={barData}
            width={chartWidth - 24}
            height={190}
            barWidth={22}
            noOfSections={5}
            yAxisThickness={1}
            xAxisThickness={1}
            frontColor={Colors.Neon_Blue_Theme_Color}
            yAxisColor="#ffffff"
            xAxisColor="#ffffff"
            valueColor="#ffffff"
            yAxisTextStyle={{color: '#ffffff'}}
            xAxisLabelTextStyle={{color: '#ffffff'}}
            rulesColor="#334155"
          />
        </View>
      </View>
    </>
  );
};

export default RevenueBarChart;
