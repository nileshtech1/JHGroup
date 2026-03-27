import React from 'react';
import {View, Text, TextInput, TouchableOpacity} from 'react-native';
import VectorIcon from '../../../../ReusableComponent/VectorIcon';
import Colors from '../../../../Assets/Style/Color';
import QuotesStyle from '../../../../utils/Stylesheet/QuotesStyle';
import SearchBar from '../../../../ReusableComponent/SearchBar';

const FilterSection = ({
  showFilter,
  handleFilter,
  startDate,
  endDate,
  setIsStartDateModalVisible,
  setIsEndDateModalVisible,
  min,
  max,
  handleMinPriceChange,
  handleMaxPriceChange,
  handleReset,
  searchQuery,
  setSearchQuery,
  handleClear,
  handleSearch,
  sentChecked,
  setSentChecked,
  acceptChecked,
  setAcceptChecked,
  invoicedChecked,
  setInvoicedChecked,
}) => {
  if (!showFilter) {
    return (
      <TouchableOpacity onPress={handleFilter} style={QuotesStyle.FilterIcon}>
        <VectorIcon
          icon="MaterialCommunityIcons"
          name="tune-variant"
          size={20}
          color={Colors.Neon_Blue_Theme_Color}
        />
        <Text style={QuotesStyle.filterActionText}>Filters</Text>
      </TouchableOpacity>
    );
  }

  return (
    <>
      <View style={QuotesStyle.filterPanel}>
        <View style={QuotesStyle.filterPanelHeader}>
          <View style={QuotesStyle.filterTitleRow}>
            <VectorIcon
              icon="MaterialCommunityIcons"
              name="tune-variant"
              size={16}
              color={Colors.Neon_Blue_Theme_Color}
            />
            <Text style={QuotesStyle.filterPanelTitle}>Filter Quotations</Text>
          </View>
          <View style={QuotesStyle.filterHeaderActions}>
            <TouchableOpacity onPress={handleReset} style={QuotesStyle.refreshIcon}>
              <VectorIcon
                icon="MaterialCommunityIcons"
                name="refresh"
                size={18}
                color={Colors.Neon_Blue_Theme_Color}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleFilter} style={QuotesStyle.FilterIcon1}>
              <VectorIcon
                icon="MaterialCommunityIcons"
                name="close-circle-outline"
                size={20}
                color={Colors.pink_theme_color}
              />
            </TouchableOpacity>
          </View>
        </View>

        <View style={QuotesStyle.dateRangeContainer}>
          <View style={QuotesStyle.filterColumn}>
            <View style={QuotesStyle.filterLabelRow}>
              <VectorIcon
                icon="MaterialCommunityIcons"
                name="calendar-range-outline"
                size={14}
                color={Colors.Neon_Blue_Theme_Color}
              />
              <Text style={QuotesStyle.labelTop}>Date Range</Text>
            </View>
            <View style={QuotesStyle.dateInputRow}>
              <TouchableOpacity
                style={QuotesStyle.dateInputTouch}
                onPress={() => setIsStartDateModalVisible(true)}>
                <View style={QuotesStyle.dateInput1}>
                  <Text style={QuotesStyle.datetext}>{startDate || 'Start'}</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                style={QuotesStyle.dateInputTouch}
                onPress={() => setIsEndDateModalVisible(true)}>
                <View style={QuotesStyle.dateInput1}>
                  <Text style={QuotesStyle.datetext}>{endDate || 'End'}</Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
          <View style={QuotesStyle.filterColumn}>
            <View style={QuotesStyle.filterLabelRow}>
              <VectorIcon
                icon="MaterialCommunityIcons"
                name="cash-multiple"
                size={14}
                color={Colors.Neon_Blue_Theme_Color}
              />
              <Text style={QuotesStyle.labelTop}>Amount Range</Text>
            </View>
            <View style={QuotesStyle.dateInputRow}>
              <TextInput
                style={QuotesStyle.dateInput}
                value={min}
                onChangeText={handleMinPriceChange}
                placeholder="Min"
                keyboardType="numeric"
                placeholderTextColor="#9da7b8"
              />
              <TextInput
                style={QuotesStyle.dateInput}
                value={max}
                onChangeText={handleMaxPriceChange}
                placeholder="Max"
                keyboardType="numeric"
                placeholderTextColor="#9da7b8"
              />
            </View>
          </View>
        </View>
      </View>

      <View style={QuotesStyle.searchContainer}>
        <SearchBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          handleClear={handleClear}
          onSearch={handleSearch}
          placeholder="Search quotations..."
        />
      </View>
      <View style={QuotesStyle.checkboxContainer}>
        <TouchableOpacity
          style={[
            QuotesStyle.statusChip,
            sentChecked && QuotesStyle.statusChipActive,
          ]}
          onPress={() => setSentChecked(!sentChecked)}>
          <VectorIcon
            icon="FontAwesome"
            name="send"
            size={12}
            color={sentChecked ? Colors.Neon_Blue_Theme_Color : '#97a4ba'}
          />
          <Text
            style={[
              QuotesStyle.statusChipText,
              sentChecked && QuotesStyle.statusChipTextActive,
            ]}>
            Sent
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            QuotesStyle.statusChip,
            acceptChecked && QuotesStyle.statusChipActive,
          ]}
          onPress={() => setAcceptChecked(!acceptChecked)}>
          <VectorIcon
            icon="MaterialCommunityIcons"
            name="check-decagram-outline"
            size={14}
            color={acceptChecked ? Colors.green_color : '#97a4ba'}
          />
          <Text
            style={[
              QuotesStyle.statusChipText,
              acceptChecked && QuotesStyle.statusChipTextActive,
            ]}>
            Accepted
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            QuotesStyle.statusChip,
            invoicedChecked && QuotesStyle.statusChipActive,
          ]}
          onPress={() => setInvoicedChecked(!invoicedChecked)}>
          <VectorIcon
            icon="MaterialCommunityIcons"
            name="receipt-text-check-outline"
            size={14}
            color={invoicedChecked ? Colors.Neon_Blue_Theme_Color : '#97a4ba'}
          />
          <Text
            style={[
              QuotesStyle.statusChipText,
              invoicedChecked && QuotesStyle.statusChipTextActive,
            ]}>
            Invoiced
          </Text>
        </TouchableOpacity>
      </View>
    </>
  );
};

export default FilterSection;
