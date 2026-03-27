import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  TextInput,
  Pressable, 
  Alert,
} from 'react-native';
import React, {useEffect, useMemo, useState} from 'react';
import {FlashList} from '@shopify/flash-list';
import {useDispatch, useSelector} from 'react-redux';
import {
  pick,
  types,
  isErrorWithCode,
  errorCodes,
} from '@react-native-documents/picker';
import Header from '../../../ReusableComponent/Header';
import SearchBar from '../../../ReusableComponent/SearchBar';
import Colors from '../../../Assets/Style/Color';
import VectorIcon from '../../../ReusableComponent/VectorIcon';
import DropdownWithIconInput from '../../../ReusableComponent/DropdownWithIconInput';
import {CreateDocumentApi} from '../../../Redux/API/CreateDocumentApi';
import DocumentStyle from '../../../utils/Stylesheet/LeftSideBarComponentStyle/DocumentStyle';
import {GetDocumentListApi} from '../../../Redux/API/GetDocumentListApi';
import DocumentListStyle from '../../../utils/Stylesheet/LeftSideBarComponentStyle/DocumentListStyle';

const Documents = ({navigation}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [documentName, setDocumentName] = useState('');
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [source, setSource] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [selectDropdownVisible, setSelectDropdownVisible] = useState(false);
  const {LoginData} = useSelector(state => state.Login);
  const {DocumentList} = useSelector(state => state.DocumentList);
  const {FranchiseDoc, RiskAssessmentDoc} = useSelector(
    state => state.JHGroupDoc,
  );
  const dispatch = useDispatch();
  const token = LoginData?.token;
  const userId = LoginData?.user?.id;

  const documentCategories = useMemo(() => {
    const dynamicCategories = [
      ...new Set(DocumentList?.data?.map(doc => doc.category)),
    ];
    const staticCategories = [
      'Risk Assessment',
      'Franchise Documents',
      'Other',
    ];
    return [...new Set([...staticCategories, ...dynamicCategories])];
  }, [DocumentList]);

  const handleSearch = query => setSearchQuery(query);
  const handleClear = () => setSearchQuery('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!token || !userId) {
          return;
        }

        const franchiseid = {
          franchise_id: userId,
        };

        await dispatch(GetDocumentListApi({token, franchiseid}));
      } catch (error) {
        console.error('Error fetching documents:', error);
      } finally {
        // console.log('done');
      }
    };

    fetchData();
  }, [dispatch, token, userId]);

  const filteredItems = useMemo(() => {
    const categoryMatches = documentCategories
      .filter(cat => cat.toLowerCase().includes(searchQuery.toLowerCase()))
      .map(cat => ({type: 'category', title: cat}));

    const documentMatches =
      searchQuery.trim() === ''
        ? []
        : (FranchiseDoc?.data || [])
            .filter(doc =>
              doc['File Name']
                .toLowerCase()
                .includes(searchQuery.toLowerCase()),
            )
            .map(doc => ({
              type: 'document',
              title: doc['File Name'],
              data: doc,
            }));

    const RiskdocumentMatches =
      searchQuery.trim() === ''
        ? []
        : (RiskAssessmentDoc?.data || [])
            .filter(doc =>
              doc['File Name']
                .toLowerCase()
                .includes(searchQuery.toLowerCase()),
            )
            .map(doc => ({
              type: 'riskdocument',
              title: doc['File Name'],
              data: doc,
            }));

    const businessDocMatches =
      searchQuery.trim() === ''
        ? []
        : (DocumentList?.data || [])
            .filter(
              doc =>
                doc.category === 'Business Docs' &&
                doc.description
                  .toLowerCase()
                  .includes(searchQuery.toLowerCase()),
            )
            .map(doc => ({
              type: 'businessdoc',
              title: doc.description,
              data: doc,
            }));

    const solarDocMatches =
      searchQuery.trim() === ''
        ? []
        : (DocumentList?.data || [])
            .filter(
              doc =>
                doc.category === 'Solar Reports' &&
                doc.description
                  .toLowerCase()
                  .includes(searchQuery.toLowerCase()),
            )
            .map(doc => ({
              type: 'solardoc',
              title: doc.description,
              data: doc,
            }));

    return [
      ...categoryMatches,
      ...documentMatches,
      ...RiskdocumentMatches,
      ...businessDocMatches,
      ...solarDocMatches,
    ];
  }, [
    searchQuery,
    documentCategories,
    FranchiseDoc,
    RiskAssessmentDoc,
    DocumentList,
  ]);

  const handleCategoryPress = category => {
    if (category === 'Risk Assessment') {
      navigation.navigate('RiskAssessmentList', {category});
    } else if (category === 'Franchise Documents') {
      navigation.navigate('FranchiseDocumentList', {category});
    } else {
      navigation.navigate('DocumentList', {category});
    }
  };

  const openDocumentLink = link => {
    navigation.navigate('PdfViewDoc', {pdfLink: link});
  };
  const openDocumentLink1 = link => {
    navigation.navigate('PdfViewRiskDoc', {pdfLink: link});
  };
  const openDocumentLink2 = link => {
    navigation.navigate('PdfViewDoc', {pdfLink: link});
  };

  const renderItem = ({item}) => {
    if (item.type === 'category') {
      return (
        <TouchableOpacity
          style={DocumentStyle.card}
          onPress={() => handleCategoryPress(item.title)}>
          <View style={DocumentStyle.cardIconWrap}>
            <VectorIcon
              icon="Entypo"
              name="folder"
              size={18}
              color={Colors.Neon_Blue_Theme_Color}
            />
          </View>
          <Text style={DocumentStyle.cardText}>{item.title}</Text>
          <VectorIcon
            icon="MaterialIcons"
            name="chevron-right"
            size={22}
            color="#8fa0bf"
          />
        </TouchableOpacity>
      );
    } else if (item.type === 'document') {
      return (
        <View style={DocumentListStyle.documentItem}>
          <View style={DocumentListStyle.docIconWrap}>
            <VectorIcon
              icon="MaterialCommunityIcons"
              name="file-document-outline"
              size={17}
              color={Colors.Neon_Blue_Theme_Color}
            />
          </View>
          <Text style={DocumentListStyle.documentTitle}>{item.title}</Text>
          <TouchableOpacity
            style={DocumentListStyle.viewButton}
            onPress={() => openDocumentLink(item.data['View Link'])}>
            <VectorIcon
              icon="MaterialCommunityIcons"
              name="eye-outline"
              size={18}
              color={Colors.white_text_color}
            />
          </TouchableOpacity>
        </View>
      );
    } else if (item.type === 'riskdocument') {
      return (
        <View style={DocumentListStyle.documentItem}>
          <View style={DocumentListStyle.docIconWrap}>
            <VectorIcon
              icon="MaterialCommunityIcons"
              name="file-document-outline"
              size={17}
              color={Colors.Neon_Blue_Theme_Color}
            />
          </View>
          <Text style={DocumentListStyle.documentTitle}>{item.title}</Text>
          <TouchableOpacity
            style={DocumentListStyle.viewButton}
            onPress={() => openDocumentLink1(item.data['View Link'])}>
            <VectorIcon
              icon="MaterialCommunityIcons"
              name="eye-outline"
              size={18}
              color={Colors.white_text_color}
            />
          </TouchableOpacity>
        </View>
      );
    } else if (item.type === 'businessdoc') {
      return (
        <View style={DocumentListStyle.documentItem}>
          <View style={DocumentListStyle.docIconWrap}>
            <VectorIcon
              icon="MaterialCommunityIcons"
              name="file-document-outline"
              size={17}
              color={Colors.Neon_Blue_Theme_Color}
            />
          </View>
          <Text style={DocumentListStyle.documentTitle}>{item.title}</Text>
          <TouchableOpacity
            style={DocumentListStyle.viewButton}
            onPress={() => openDocumentLink2(item.data.file)}>
            <VectorIcon
              icon="MaterialCommunityIcons"
              name="eye-outline"
              size={18}
              color={Colors.white_text_color}
            />
          </TouchableOpacity>
        </View>
      );
    } else if (item.type === 'solardoc') {
      return (
        <View style={DocumentListStyle.documentItem}>
          <View style={DocumentListStyle.docIconWrap}>
            <VectorIcon
              icon="MaterialCommunityIcons"
              name="file-document-outline"
              size={17}
              color={Colors.Neon_Blue_Theme_Color}
            />
          </View>
          <Text style={DocumentListStyle.documentTitle}>{item.title}</Text>
          <TouchableOpacity
            style={DocumentListStyle.viewButton}
            onPress={() => openDocumentLink2(item.data.file)}>
            <VectorIcon
              icon="MaterialCommunityIcons"
              name="eye-outline"
              size={18}
              color={Colors.white_text_color}
            />
          </TouchableOpacity>
        </View>
      );
    }
    return null;
  };

  const handleUploadNew = async () => {
    try {
      const res = await pick({
        type: [types.allFiles],
      });
      setSelectedDocument(res[0]);
    } catch (err) {
      if (
        !isErrorWithCode(err) ||
        err.code !== errorCodes.OPERATION_CANCELED
      ) {
        console.error('Error picking document', err);
      }
    }
  };

  const handleAddDocument = async () => {
    setIsUploading(true);
    const id = LoginData?.user?.id;
    const loginToken = LoginData?.token;
    const franchiseid = {
      franchise_id: id,
    };

    const formData = new FormData();
    formData.append('franchise_id', id);
    formData.append('category', source);
    formData.append('description', documentName);
    if (selectedDocument) {
      formData.append('file', selectedDocument);
    }
    dispatch(CreateDocumentApi(formData)).then(res => {
      if (res?.payload?.status === true) {
        setIsUploading(false);
        Alert.alert('Success', 'Document uploaded successfully!');
        setIsModalVisible(false);
        dispatch(GetDocumentListApi({token: loginToken, franchiseid}));
      }
    });
  };

  return (
    <View style={DocumentStyle.container}>
      <Header notificationIcon={true} />
      <View style={DocumentStyle.headerBlock}>
        <Text style={DocumentStyle.title}>Document Categories</Text>
        <SearchBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onSearch={handleSearch}
          handleClear={handleClear}
          placeholder="Search for Document"
        />
      </View>
      <View style={DocumentStyle.categoriesContainer}>
        {filteredItems.length === 0 ? (
          <View style={DocumentStyle.emptyState}>
            <Text style={DocumentStyle.noCategoryText}>No results found</Text>
          </View>
        ) : (
          <FlashList
            data={filteredItems}
            renderItem={renderItem}
            keyExtractor={(item, index) => `${item.title}_${index}`}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
      <TouchableOpacity
        style={DocumentStyle.button}
        onPress={() => setIsModalVisible(true)}>
        <VectorIcon
          icon="MaterialCommunityIcons"
          name="upload-outline"
          size={18}
          color={Colors.white_text_color}
        />
        <Text style={DocumentStyle.buttonText}>Upload New</Text>
      </TouchableOpacity>

      <Modal
        visible={isModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsModalVisible(false)}>
        <View style={DocumentStyle.modalOverlay}>
          <Pressable style={DocumentStyle.modalContent}>
            <View style={DocumentStyle.modalHeader}>
              <Text style={DocumentStyle.modalTitle}>Upload New Document</Text>
              <TouchableOpacity
                style={DocumentStyle.modalCloseButton}
                onPress={() => setIsModalVisible(false)}>
                <VectorIcon
                  icon="MaterialCommunityIcons"
                  name="close"
                  size={18}
                  color={Colors.white_text_color}
                />
              </TouchableOpacity>
            </View>
            <Text style={DocumentStyle.modalSubtitle}>
              Add category, description and file.
            </Text>
            <DropdownWithIconInput
              label="Document Category"
              placeholder="Select Document Category"
              value={source}
              placeholderTextColor={Colors.gray_html_color}
              valueTextColor={Colors.white_text_color}
              inputBackgroundColor="#121212"
              inputBorderColor="#2c2c2c"
              labelColor={Colors.Neon_Blue_Theme_Color}
              iconColor={Colors.Neon_Blue_Theme_Color}
              selectDropdownVisible={selectDropdownVisible}
              setSelectDropdownVisible={setSelectDropdownVisible}
              onChangeText={setSource}
              toggleDropdown={() =>
                setSelectDropdownVisible(!selectDropdownVisible)
              }
              iconName="file"
              dropdownList={documentCategories}
              onSelect={setSource}
            />
            <Text style={DocumentStyle.modalFieldLabel}>Description</Text>
            <TextInput
              style={DocumentStyle.documentNameInput}
              placeholder="Description"
              placeholderTextColor={Colors.gray_html_color}
              value={documentName}
              onChangeText={setDocumentName}
              multiline
              textAlignVertical="top"
            />
            <TouchableOpacity
              style={DocumentStyle.selectFileButton}
              onPress={handleUploadNew}>
              <VectorIcon
                icon="Entypo"
                name="folder"
                size={20}
                color={'#fff'}
              />
              <Text style={DocumentStyle.buttonText}>Select Document</Text>
            </TouchableOpacity>
            {selectedDocument ? (
              <View style={DocumentStyle.selectedFileChip}>
                <VectorIcon
                  icon="MaterialCommunityIcons"
                  name="file-check-outline"
                  size={16}
                  color={Colors.green_color}
                />
                <Text style={DocumentStyle.selectedFile} numberOfLines={1}>
                  {selectedDocument.name}
                </Text>
              </View>
            ) : (
              <Text style={DocumentStyle.selectedFileMuted}>
                No document selected
              </Text>
            )}
            <View style={DocumentStyle.actionsRow}>
              {isUploading ? (
                <Text style={DocumentStyle.waitText}>Please wait...</Text>
              ) : (
                <>
                  <TouchableOpacity
                    style={DocumentStyle.cancelButton}
                    onPress={() => setIsModalVisible(false)}>
                    <Text style={DocumentStyle.buttonText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={DocumentStyle.uploadButton}
                    onPress={handleAddDocument}>
                    <Text style={DocumentStyle.buttonText}>Add Document</Text>
                  </TouchableOpacity>
                </>
              )}
            </View>
          </Pressable>
        </View>
      </Modal>
    </View>
  );
};

export default Documents;
