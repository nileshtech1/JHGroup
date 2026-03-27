import React from 'react';
import {View, Text, useWindowDimensions} from 'react-native';
import {PieChart} from 'react-native-gifted-charts';
import {Canvas, Rect, LinearGradient, Circle, vec} from '@shopify/react-native-skia';
import Colors from '../../../../Assets/Style/Color';
import RevenueRevenueStyle from '../../../../utils/Stylesheet/RevenueRevenueStyle';

const RevenuePieChart = ({pieData}) => {
  const hasPieData =
    pieData?.length > 0 && pieData.some(item => item.value > 0);
  const {width} = useWindowDimensions();
  const chartWidth = Math.max(260, Math.min(width - 40, 420));
  const canvasHeight = 240;

  // Validate the data prop
  if (!pieData || pieData.length === 0) {
    return (
      <View style={RevenueRevenueStyle.chartContainer}>
        <Text
          style={{
            color: Colors.white_text_color,
            textAlign: 'center',
            marginTop: 20,
          }}>
          No data available for the pie chart.
        </Text>
      </View>
    );
  }

  return (
    <View style={RevenueRevenueStyle.chartContainer}>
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
        <View style={RevenueRevenueStyle.chartContent}>
          <View style={RevenueRevenueStyle.chartTitleRow}>
            <Text style={RevenueRevenueStyle.chartTitle}>MTD Revenue</Text>
            <Text style={RevenueRevenueStyle.chartSubtitle}>
              {hasPieData ? 'Paid vs Unpaid vs Sent' : 'No Data'}
            </Text>
          </View>
          {hasPieData ? (
            <PieChart
              data={pieData}
              radius={74}
              showText
              textSize={11}
              textColor="#ffffff"
              showValuesAsLabels
              backgroundColor="transparent"
              innerRadius={36}
              centerLabelComponent={() => (
                <Text style={RevenueRevenueStyle.centerLabel}>MTD Rev</Text>
              )}
            />
          ) : (
            <View style={RevenueRevenueStyle.noDataContainer}>
              <Text style={RevenueRevenueStyle.noDataText}>
                No Revenue Data Available
              </Text>
            </View>
          )}
        </View>
      </View>
      <View style={RevenueRevenueStyle.legendContainer}>
        <View style={RevenueRevenueStyle.legendItem}>
          <View
            style={[
              RevenueRevenueStyle.legendColor,
              {backgroundColor: Colors.green_color},
            ]}
          />
          <Text style={RevenueRevenueStyle.legendText}>Paid</Text>
        </View>
        <View style={RevenueRevenueStyle.legendItem}>
          <View
            style={[
              RevenueRevenueStyle.legendColor,
              {backgroundColor: Colors.blue_theme_Color},
            ]}
          />
          <Text style={RevenueRevenueStyle.legendText}>Unpaid</Text>
        </View>
        <View style={RevenueRevenueStyle.legendItem}>
          <View
            style={[
              RevenueRevenueStyle.legendColor,
              {backgroundColor: Colors.Neon_Pink_Theme_Color},
            ]}
          />
          <Text style={RevenueRevenueStyle.legendText}>Total Sent</Text>
        </View>
      </View>
    </View>
  );
};

export default RevenuePieChart;
