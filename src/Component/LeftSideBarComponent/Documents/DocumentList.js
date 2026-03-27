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

const DocumentList = ({route}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const {category} = route?.params || {};
  const navigation = useNavigation();
  const {DocumentList: documentListData} = useSelector(state => state.DocumentList);

  // Filter documents by category
  const filteredDocuments = useMemo(() => {
    return documentListData?.data?.filter(item => item.category === category) || [];
  }, [documentListData, category]);

  const handleSearch = query => {
    setSearchQuery(query);
  };

  const handleClear = () => {
    setSearchQuery('');
  };

  const filteredResults = useMemo(() => {
    return filteredDocuments.filter(item =>
      item.description.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [searchQuery, filteredDocuments]);

  const renderDocumentItem = ({item}) => {
    return (
      <View style={DocumentListStyle.documentItem}>
        <View style={DocumentListStyle.docIconWrap}>
          <VectorIcon
            icon="MaterialCommunityIcons"
            name="file-document-outline"
            size={17}
            color="#4da3ff"
          />
        </View>
        <Text style={DocumentListStyle.documentTitle}>{item.description}</Text>
        <TouchableOpacity
          style={DocumentListStyle.viewButton}
          onPress={() => openDocumentLink(item.file)}>
          <VectorIcon
            icon="MaterialCommunityIcons"
            name="eye-outline"
            size={18}
            color="#fff"
          />
        </TouchableOpacity>
      </View>
    );
  };

  const openDocumentLink = link => {
    navigation.navigate('PdfViewDoc', {pdfLink: link});
  };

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
            keyExtractor={item => item.id.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={DocumentListStyle.flatListContainer}
          />
        )}
      </View>
    </View>
  );
};

export default DocumentList;
