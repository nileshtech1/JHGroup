import React from 'react';
import {View, TouchableOpacity, Text, ScrollView, Image} from 'react-native';
import VectorIcon from '../../../ReusableComponent/VectorIcon';
import Colors from '../../../Assets/Style/Color';
import DashboardStyle from '../../../utils/Stylesheet/DashboardStyle';
import ScheduleItem from './ScheduleItem';
import {coffeBreak} from '../../../Assets/Images';

const ScheduleBox = ({
  title,
  schedules,
  colorCategories,
  handleSchedule,
  routeName,
  handleRefresh,
}) => {
  const capitalizeFirstLetter = str => {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  const filteredSchedules = schedules?.filter(task => {
    if (task?.type === 'Quote') return false;
    if (task?.type === 'Job' && !task?.customer_id) return false;
    return true;
  });

  const hasSchedules = filteredSchedules?.length > 0;

  return (
    <View style={DashboardStyle.scheduleBox}>
      <TouchableOpacity
        onPress={() => hasSchedules && handleSchedule(routeName)}
        disabled={!hasSchedules}>
        <Text
          style={[
            DashboardStyle.scheduleTitle,
            !hasSchedules && {color: Colors.gray_text_color},
          ]}>
          {title}
        </Text>
      </TouchableOpacity>
      <ScrollView
        contentContainerStyle={DashboardStyle.scheduleScrollView}
        nestedScrollEnabled={true}
        showsVerticalScrollIndicator={false}>
        {!hasSchedules ? (
          <View style={DashboardStyle.noScheduleContainer}>
            <Image
              source={coffeBreak}
              resizeMode="contain"
              style={DashboardStyle.noScheduleImage}
            />
            <Text style={DashboardStyle.noScheduleText}>
              No schedule for {title}
            </Text>
          </View>
        ) : (
          filteredSchedules?.map((task, index) => (
            <ScheduleItem
              key={index}
              task={task}
              colorCategories={colorCategories}
              handleSchedule={handleSchedule}
              handleRefresh={handleRefresh}
              routeName={routeName}
              capitalizeFirstLetter={capitalizeFirstLetter}
            />
          ))
        )}
      </ScrollView>
      {filteredSchedules?.filter(task => task?.customer_id !== null)?.length >
        1 && (
        <VectorIcon
          icon="FontAwesome"
          name="long-arrow-down"
          size={20}
          color={Colors.white_Icon_Color}
          style={DashboardStyle.bottomArrowIcon}
        />
      )}
    </View>
  );
};

export default ScheduleBox;
