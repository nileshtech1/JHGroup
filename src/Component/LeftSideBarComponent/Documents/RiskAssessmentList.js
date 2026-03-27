import {
  View,
  Text, 
  TouchableOpacity,
} from 'react-native';
import React, {useMemo, useState} from 'react';
import {FlashList} from '@shopify/flash-list';
import Header from '../../../ReusableComponent/Header';
import SearchBar from '../../../ReusableComponent/SearchBar';
import {useNavigation} from '@react-navigation/native';
import DocumentListStyle from '../../../utils/Stylesheet/LeftSideBarComponentStyle/DocumentListStyle';
import {useSelector} from 'react-redux';
import VectorIcon from '../../../ReusableComponent/VectorIcon';

const RiskAssessmentList = ({route}) => {
  const navigation = useNavigation();
  const {category} = route?.params || {};
  const [searchQuery, setSearchQuery] = useState('');
  const {RiskAssessmentDoc} = useSelector(state => state.JHGroupDoc);

  const handleSearch = query => {
    setSearchQuery(query);
  };

  const handleClear = () => {
    setSearchQuery('');
  };

  const filteredResults = useMemo(() => {
    const data = Array.isArray(RiskAssessmentDoc?.data)
      ? RiskAssessmentDoc.data
      : [];

    return data.filter(item =>
      item['File Name']?.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [searchQuery, RiskAssessmentDoc]);

  const openDocumentLink = link => {
    navigation.navigate('PdfViewRisk', {pdfLink: link});
  };

  const renderDocumentItem = ({item}) => (
    <View style={DocumentListStyle.documentItem}>
      <View style={DocumentListStyle.docIconWrap}>
        <VectorIcon
          icon="MaterialCommunityIcons"
          name="file-document-outline"
          size={17}
          color="#4da3ff"
        />
      </View>
      <Text style={DocumentListStyle.documentTitle}>{item['File Name']}</Text>

      <TouchableOpacity
        style={DocumentListStyle.viewButton}
        onPress={() => openDocumentLink(item['View Link'])}>
        <VectorIcon
          icon="MaterialCommunityIcons"
          name="eye-outline"
          size={18}
          color="#fff"
        />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={DocumentListStyle.container}>
      <Header notificationIcon={true} backButton={true} route="Documents" />
      <View style={DocumentListStyle.headerBlock}>
        {category && (
          <Text style={DocumentListStyle.categoryName}>{category}</Text>
        )}
        <SearchBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          handleClear={handleClear}
          onSearch={handleSearch}
          placeholder="Search for Documents"
        />
      </View>

      <View style={DocumentListStyle.contentContainer}>
        {filteredResults.length === 0 ? (
          <View style={DocumentListStyle.emptyState}>
            <Text style={DocumentListStyle.noCategoryText}>
              No Document found
            </Text>
          </View>
        ) : (
          <FlashList
            data={filteredResults}
            renderItem={renderDocumentItem}
            keyExtractor={item => item['File ID']}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={DocumentListStyle.flatListContainer}
          />
        )}
      </View>
    </View>
  );
};

export default RiskAssessmentList;
