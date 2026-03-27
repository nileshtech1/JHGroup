import React from 'react';
import {View} from 'react-native';
import StatCard from './StatCard';
import ContactCardStyle from '../../../../utils/Stylesheet/ContactCardStyle';

const StatsGrid = ({
  totalJobs,
  lifeTimeValue,
  latestInvoice,
  avgDaysToPay,
  avgEfficiency,
  referral,
  googleReview,
  avgEnjoymentScale,
}) => (
  <View style={ContactCardStyle.statsGrid}>
    <StatCard
      label="Jobs Completed"
      value={totalJobs || '-'}
      icon="briefcase-check-outline"
      iconFamily="MaterialCommunityIcons"
    />
    <StatCard
      label="Lifetime Value"
      value={lifeTimeValue ? `$${lifeTimeValue}` : '-'}
      icon="cash-multiple"
      iconFamily="MaterialCommunityIcons"
    />
    <StatCard
      label="Last Invoice"
      value={
        latestInvoice?.DateString
          ? new Date(latestInvoice.DateString).toLocaleDateString()
          : '-'
      }
      icon="receipt-text-outline"
      iconFamily="MaterialCommunityIcons"
    />
    <StatCard
      label="Avg. Days to Pay"
      value={avgDaysToPay || '-'}
      icon="calendar-check-outline"
      iconFamily="MaterialCommunityIcons"
    />
    <StatCard
      label="Job Efficiency"
      value={avgEfficiency || '-'}
      icon="speedometer"
      iconFamily="MaterialCommunityIcons"
    />
    <StatCard
      label="Referrals"
      value={referral || '-'}
      icon="account-multiple-plus-outline"
      iconFamily="MaterialCommunityIcons"
    />
    <StatCard
      label="Google Review"
      value={googleReview || '-'}
      icon="star-circle-outline"
      iconFamily="MaterialCommunityIcons"
    />
    <StatCard
      label="Enjoyment Scale"
      value={avgEnjoymentScale || '-'}
      icon="emoticon-happy-outline"
      iconFamily="MaterialCommunityIcons"
    />
  </View>
);

export default StatsGrid;
