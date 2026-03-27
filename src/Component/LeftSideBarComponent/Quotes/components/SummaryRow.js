import React from 'react';
import { View, Text } from 'react-native';
import QuotesStyle from '../../../../utils/Stylesheet/QuotesStyle';

const SummaryRow = ({ totalSent, totalAcceptedCount, acceptanceRate }) => {
  return (
    <View style={QuotesStyle.summaryRow}>
      <View style={QuotesStyle.summaryBox}>
        <Text style={QuotesStyle.label}>Total Sent</Text>
        <Text style={QuotesStyle.summaryText}>{totalSent.toFixed(0)}</Text>
      </View>
      <View style={QuotesStyle.summaryBox}>
        <Text style={QuotesStyle.label}>Total Accepted</Text>
        <Text style={QuotesStyle.summaryText}>{totalAcceptedCount.toFixed(0)}</Text>
      </View>
      <View style={QuotesStyle.summaryBox}>
        <Text style={QuotesStyle.label}>Acceptance Rate</Text>
        <Text style={QuotesStyle.summaryText}>{acceptanceRate.toFixed(2)}%</Text>
      </View>
    </View>
  );
};

export default SummaryRow;