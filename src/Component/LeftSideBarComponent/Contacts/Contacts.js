import React, {useState, useEffect, useMemo, useCallback} from 'react';
import {View, Text, TouchableOpacity, RefreshControl} from 'react-native';
import {FlashList} from '@shopify/flash-list';
import Header from '../../../ReusableComponent/Header';
import SearchBar from '../../../ReusableComponent/SearchBar';
import Colors from '../../../Assets/Style/Color';
import {useSelector, useDispatch} from 'react-redux';
import {GetCustomerListApi} from '../../../Redux/API/GetCustomerListApi';
import ContactStyle from '../../../utils/Stylesheet/LeftSideBarComponentStyle/ContactsStyle';
import {useNavigation} from '@react-navigation/native';
import VectorIcon from '../../../ReusableComponent/VectorIcon';
import CategoryDonutChart from './Components/CategoryDonutChart';

const CATEGORY_ORDER = ['residential', 'storefront', 'commercial', 'supplier'];
const CATEGORY_COLORS = {
    residential: Colors.green_color,
    storefront: Colors.blue_theme_Color,
    commercial: Colors.Neon_Pink_Theme_Color,
    supplier: Colors.theme_background,
};

const Contacts = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const {CustomerList} = useSelector(state => state.CustomerList);
  const {LoginData} = useSelector(state => state.Login);
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const fetchData = useCallback(async () => {
    setRefreshing(true);
    const id = LoginData?.user?.id;
    const franchiseid = {
      franchise_id: id,
    };
    try {
      const token = LoginData?.token;
      await dispatch(GetCustomerListApi({token, franchiseid}));
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setRefreshing(false);
    }
  }, [LoginData, dispatch]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const onRefresh = useCallback(() => {
    fetchData();
  }, [fetchData]);

  const handleSearch = query => {
    setSearchQuery(query);
  };

  const handleClear = () => {
    setSearchQuery('');
  };

  const filteredContacts = useMemo(() => {
    if (!CustomerList?.franchise_customer) {
      return [];
    }

    const term = searchQuery.toLowerCase();
    const filtered = CustomerList.franchise_customer.filter(contact => {
      if (!contact) return false;

      const firstName = contact?.first_name || '';
      const lastName = contact?.last_name || '';
      const businessName = contact?.business_name || '';
      const categoriesString = (contact?.contact_category || [])
        .join(' ')
        .toLowerCase();
      const phone = contact?.phone?.toString() || '';
      const email = contact?.email || '';

      return (
        firstName.toLowerCase().includes(term) ||
        lastName.toLowerCase().includes(term) ||
        businessName.toLowerCase().includes(term) ||
        categoriesString.includes(term) ||
        phone.includes(term) ||
        email.includes(term)
      );
    });

    filtered.sort((a, b) => {
      const nameA = `${a?.first_name || ''} ${a?.last_name || ''}`.toLowerCase();
      const nameB = `${b?.first_name || ''} ${b?.last_name || ''}`.toLowerCase();
      return nameA.localeCompare(nameB);
    });

    return filtered;
  }, [searchQuery, CustomerList]);

  const pieData = useMemo(() => {
    const counts = {
      residential: 0,
      storefront: 0,
      commercial: 0,
      supplier: 0,
    };

    filteredContacts.forEach(contact => {
      (contact?.contact_category || []).forEach(category => {
        if (counts.hasOwnProperty(category)) {
          counts[category] += 1;
        }
      });
    });

    return CATEGORY_ORDER.map(category => ({
      label: category,
      value: counts[category],
      color: CATEGORY_COLORS[category],
      percentage: filteredContacts.length
        ? Number(((counts[category] / filteredContacts.length) * 100).toFixed(1))
        : 0,
    }));
  }, [filteredContacts]);

  const handleContact = item => {
    navigation.navigate('Contact Card', {item});
  };

  const capitalizeFirstLetter = str => {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  const renderContactItem = ({item}) => {
    const fullName = `${capitalizeFirstLetter(item?.first_name)} ${capitalizeFirstLetter(
      item?.last_name,
    )}`.trim();
    const initials = `${item?.first_name?.[0] || ''}${item?.last_name?.[0] || ''}`.toUpperCase();
    const contactCategories = (item?.contact_category || []).map(c => c.toLowerCase());

    return (
      <TouchableOpacity
        style={ContactStyle.contactCard}
        onPress={() => handleContact(item)}
        activeOpacity={0.85}>
        <View style={ContactStyle.contactTopRow}>
          <View style={ContactStyle.avatarBubble}>
            <Text style={ContactStyle.avatarText}>{initials || 'C'}</Text>
          </View>
          <View style={ContactStyle.contactMainInfo}>
            <Text style={ContactStyle.contactName}>
              {fullName || 'Unknown Contact'}
            </Text>
            <Text style={ContactStyle.contactEmail} numberOfLines={1}>
              {item?.email || 'No email'}
            </Text>
          </View>
          <VectorIcon
            icon="MaterialIcons"
            name="chevron-right"
            size={22}
            color="#7a869f"
          />
        </View>

        <View style={ContactStyle.categoryBarRow}>
          {CATEGORY_ORDER.map(category => {
            const isActive = contactCategories.includes(category);
            return (
              <View
                key={`${item?.id}-${category}`}
                style={[
                  ContactStyle.categoryBarSegment,
                  {backgroundColor: CATEGORY_COLORS[category]},
                  !isActive && ContactStyle.categoryBarSegmentInactive,
                ]}
              />
            );
          })}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={ContactStyle.container}>
      <Header notificationIcon={true} />
      <View style={ContactStyle.contentContainer}>
        <View style={ContactStyle.chartCard}>
          <CategoryDonutChart data={pieData} title="Contacts" total={filteredContacts.length} />

          <View style={ContactStyle.colorCodesContainer}>
            {pieData.map(category => (
              <View key={category.label} style={ContactStyle.colorItem}>
                <View
                  style={[
                    ContactStyle.colorBox,
                    {backgroundColor: category.color},
                  ]}
                />
                <Text style={ContactStyle.colorLabel}>{capitalizeFirstLetter(category.label)}</Text>
                <Text style={ContactStyle.colorPercent}>{category.percentage}%</Text>
              </View>
            ))}
          </View>
        </View>

        <SearchBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onSearch={handleSearch}
          handleClear={handleClear}
          placeholder="Search for contacts..."
        />

        {filteredContacts?.length === 0 ? (
          <View style={ContactStyle.noDataContainer}>
            <Text style={ContactStyle.noCategoryText}>No Contact found</Text>
          </View>
        ) : (
          <FlashList
            data={filteredContacts}
            keyExtractor={item => `${item?.id}`}
            estimatedItemSize={96}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={ContactStyle.listContent}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
                tintColor={Colors.Neon_Blue_Theme_Color}
                colors={[Colors.Neon_Blue_Theme_Color]}
                progressBackgroundColor={Colors.grey_bg_Color}
              />
            }
            renderItem={renderContactItem}
          />
        )}
      </View>
    </View>
  );
};

export default Contacts;
