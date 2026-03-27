import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {Card} from 'react-native-paper';
import VectorIcon from '../../../../ReusableComponent/VectorIcon';
import Colors from '../../../../Assets/Style/Color';
import QuotesStyle from '../../../../utils/Stylesheet/QuotesStyle';
import {useSelector} from 'react-redux';
import moment from 'moment';

const QuoteCard = ({
  item,
  handleCardClick,
  handleEditClick,
  handleAddSchedule,
  handleEditStatus,
  capitalizeFirstLetter,
  getTotalPrice,
}) => {
  const {InvoiceList} = useSelector(state => state.InvoiceList);
  const isInvoiced = InvoiceList?.Invoices?.some(
    invoice =>
      invoice?.Reference === item?.quotation_serial_no ||
      invoice?.Reference === item?.quotation_no,
  );
  const isDeclinedOrDeleted = ['declined', 'deleted'].includes(
    item?.status?.toLowerCase(),
  );

  const statusColor =
    item?.status?.toLowerCase() === 'accepted'
      ? '#278824'
      : item?.status?.toLowerCase() === 'draft'
      ? '#B4BAC7'
      : item?.status?.toLowerCase() === 'sent'
      ? '#D4B506'
      : Colors.pink_theme_color;

  return (
    <Card style={QuotesStyle.card}>
      <Card.Content style={QuotesStyle.cardContent}>
        <View key={item.quotation_no}>
          <View style={QuotesStyle.topMetaRow}>
            <View style={QuotesStyle.metaPill}>
              <VectorIcon
                icon="MaterialCommunityIcons"
                name="file-document-outline"
                size={13}
                color="#97a4ba"
              />
              <Text style={QuotesStyle.quoteNoText}>
                {item.quotation_serial_no || 'N/A'}
              </Text>
            </View>
            <View style={QuotesStyle.metaPill}>
              <VectorIcon
                icon="MaterialCommunityIcons"
                name="calendar-month-outline"
                size={13}
                color="#97a4ba"
              />
              <Text style={QuotesStyle.dateText}>
                {moment(item?.created_at).format('DD MMM YYYY')}
              </Text>
            </View>
          </View>

          <View style={QuotesStyle.customerRow}>
            <View style={QuotesStyle.customerCell}>
              <Text style={QuotesStyle.cardLabel}>Customer</Text>
              <Text style={QuotesStyle.customerName}>
                {capitalizeFirstLetter(item.customer_name)}
              </Text>
            </View>
            <View style={[QuotesStyle.statusPill, {borderColor: statusColor}]}>
              <Text style={[QuotesStyle.statusPillText, {color: statusColor}]}>
                {item?.status || 'N/A'}
              </Text>
              {item.status?.toLowerCase() === 'sent' && (
                <TouchableOpacity
                  style={QuotesStyle.statusEditButton}
                  onPress={() => handleEditStatus(item)}>
                  <VectorIcon
                    icon="FontAwesome"
                    name="edit"
                    size={15}
                    color={Colors.white_text_color}
                  />
                </TouchableOpacity>
              )}
            </View>
          </View>

          <View style={QuotesStyle.locationContainer}>
            <VectorIcon
              icon="MaterialCommunityIcons"
              name="map-marker-outline"
              size={14}
              color={Colors.white_text_color}
            />
            <Text style={QuotesStyle.locationText}>
              {item.category_address || 'Address not available'}
            </Text>
          </View>

          <View style={QuotesStyle.metricsRow}>
            <View style={QuotesStyle.metricItem}>
              <Text style={QuotesStyle.cardLabel}>Category</Text>
              <Text style={QuotesStyle.cardValue}>
                {capitalizeFirstLetter(item?.category_type)}
              </Text>
            </View>
            <View style={QuotesStyle.metricItem}>
              <Text style={QuotesStyle.cardLabel}>Amount</Text>
              <View style={QuotesStyle.amountRow}>
                <Text
                  style={[
                    QuotesStyle.cardValue,
                    {color: Colors.green_color},
                  ]}>
                  ${getTotalPrice(item).total}
                </Text>
                {getTotalPrice(item).showPlus && (
                  <VectorIcon
                    icon="Feather"
                    name="plus"
                    size={13}
                    color={Colors.green_color}
                  />
                )}
              </View>
            </View>
          </View>

          {isInvoiced ? (
            <View style={QuotesStyle.cardActionsRow}>
              <TouchableOpacity
                style={[QuotesStyle.primaryAction, QuotesStyle.actionButtonBase]}
                onPress={() => handleCardClick(item)}>
                <VectorIcon
                  icon="MaterialCommunityIcons"
                  name="eye-outline"
                  size={16}
                  color={Colors.white_text_color}
                />
                <Text style={QuotesStyle.cardLabel1}>View</Text>
              </TouchableOpacity>
              <View style={[QuotesStyle.invoicedButton, QuotesStyle.actionButtonBase]}>
                <VectorIcon
                  icon="MaterialCommunityIcons"
                  name="lock-outline"
                  size={16}
                  color={Colors.white_text_color}
                />
                <Text style={QuotesStyle.cardLabel1}>Invoiced</Text>
              </View>
            </View>
          ) : (
            <View style={QuotesStyle.cardActionsRow}>
              <TouchableOpacity
                style={[QuotesStyle.primaryAction, QuotesStyle.actionButtonBase]}
                onPress={() => handleCardClick(item)}>
                <VectorIcon
                  icon="MaterialCommunityIcons"
                  name="eye-outline"
                  size={16}
                  color={Colors.white_text_color}
                />
                <Text style={QuotesStyle.cardLabel1}>View</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  QuotesStyle.primaryAction,
                  QuotesStyle.actionButtonBase,
                  isDeclinedOrDeleted && QuotesStyle.disabledButton,
                ]}
                disabled={isDeclinedOrDeleted}
                onPress={() => handleEditClick(item)}>
                <VectorIcon
                  icon="MaterialCommunityIcons"
                  name={isDeclinedOrDeleted ? 'lock-outline' : 'pencil-outline'}
                  size={16}
                  color={Colors.white_text_color}
                />
                <Text style={QuotesStyle.cardLabel1}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  QuotesStyle.primaryAction,
                  QuotesStyle.actionButtonBase,
                  isDeclinedOrDeleted && QuotesStyle.disabledButton,
                ]}
                disabled={isDeclinedOrDeleted}
                onPress={() => handleAddSchedule(item)}>
                <VectorIcon
                  icon="MaterialCommunityIcons"
                  name={isDeclinedOrDeleted ? 'lock-outline' : 'calendar-plus'}
                  size={16}
                  color={Colors.white_text_color}
                />
                <Text style={QuotesStyle.cardLabel1}>Schedule</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </Card.Content>
    </Card>
  );
};

export default QuoteCard;
