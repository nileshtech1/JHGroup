import React from 'react';
import {View, TouchableOpacity, Text} from 'react-native';
import {PieChart} from 'react-native-gifted-charts';
import Colors from '../../../Assets/Style/Color';
import DashboardStyle from '../../../utils/Stylesheet/DashboardStyle';

const ChartCenterLabel = ({text}) => (
  <Text style={DashboardStyle.chartCenterLabel}>{text}</Text>
);

const DashboardCharts = ({
  pieData,
  data1,
  labels,
  data2,
  labels1,
  navigation,
}) => {
  const calculatePercentage = (value, total) =>
    ((value / total) * 100).toFixed(1);
  const total2 = data2.reduce((acc, item) => acc + item.value, 0);

  const chartData2 = data2.map(item => ({
    ...item,
    text: `${calculatePercentage(item.value, total2)}%`,
  }));

  const hasPieData =
    pieData?.length > 0 && pieData.some(item => item.value > 0);
  const hasExpenseData =
    data2?.length > 0 && data2.some(item => item.value > 0);

  return (
    <View style={DashboardStyle.chartContainer}>
      <TouchableOpacity
        onPress={() => navigation.navigate('Revenue')}
        style={DashboardStyle.chartWrapper}>
        {hasPieData ? (
          <>
            <PieChart
              data={pieData}
              radius={70}
              showText
              textSize={12}
              textColor="#ffffff"
              backgroundColor={Colors.grey_bg_Color}
              showValuesAsLabels
              innerRadius={35}
              centerLabelComponent={() => (
                <ChartCenterLabel text="MTD Revenue" />
              )}
            />
            <View style={DashboardStyle.labelsContainer}>
              {data1?.map((data, index) => (
                <View key={index} style={DashboardStyle.labelItem}>
                  <View
                    style={[
                      DashboardStyle.colorBox,
                      {backgroundColor: data.color},
                    ]}
                  />
                  <Text style={DashboardStyle.labelText}>{labels[index]}</Text>
                </View>
              ))}
            </View>
          </>
        ) : (
          <View style={DashboardStyle.noDataContainer}>
            <Text style={DashboardStyle.noDataText}>
              No Revenue Data Available
            </Text>
          </View>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.navigate('Expenses')}
        style={DashboardStyle.chartWrapper}>
        {hasExpenseData ? (
          <>
            <PieChart
              data={chartData2}
              radius={70}
              showText
              textSize={12}
              textColor="#ffffff"
              backgroundColor={Colors.grey_bg_Color}
              innerRadius={35}
              centerLabelComponent={() => (
                <ChartCenterLabel text="MTD Expenses" />
              )}
            />
            <View style={DashboardStyle.labelsContainer}>
              {data2?.map((data, index) => (
                <View key={index} style={DashboardStyle.labelItem}>
                  <View
                    style={[
                      DashboardStyle.colorBox,
                      {backgroundColor: data.color},
                    ]}
                  />
                  <Text style={DashboardStyle.labelText}>{labels1[index]}</Text>
                </View>
              ))}
            </View>
          </>
        ) : (
          <View style={DashboardStyle.noDataContainer}>
            <Text style={DashboardStyle.noDataText}>
              No Expense Data Available
            </Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default DashboardCharts;
