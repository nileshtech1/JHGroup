import React, {useEffect, useState} from 'react';
import {Modal, View, Text, TouchableOpacity, StyleSheet, FlatList} from 'react-native';

const ITEM_HEIGHT = 40;
const HOURS_OPTIONS = Array.from({length: 12}, (_, i) => (i + 1).toString());
const MIN_OPTIONS = [
  '00',
  '05',
  '10',
  '15',
  '20',
  '25',
  '30',
  '35',
  '40',
  '45',
  '50',
  '55',
];
const DAY_SECTION_OPTIONS = ['AM', 'PM'];

const TimePickerModal = ({ visible, onClose, onSave, initialTime }) => {
  const [selectedHour, setSelectedHour] = useState(initialTime?.hour || '12');
  const [selectedMin, setSelectedMin] = useState(initialTime?.minute || '00');
  const [selectedDaySection, setSelectedDaySection] = useState(
    initialTime?.daySection || 'AM',
  );

  useEffect(() => {
    if (visible) {
      setSelectedHour(initialTime?.hour || '12');
      setSelectedMin(initialTime?.minute || '00');
      setSelectedDaySection(initialTime?.daySection || 'AM');
    }
  }, [visible, initialTime]);

  const hourListRef = React.useRef(null);
  const minListRef = React.useRef(null);
  const periodListRef = React.useRef(null);

  const handleSave = () => {
    onSave({
      hour: selectedHour,
      minute: selectedMin,
      daySection: selectedDaySection,
    });
    onClose();
  };

  useEffect(() => {
    if (!visible) return;

    const timer = setTimeout(() => {
      const hourIndex = Math.max(0, HOURS_OPTIONS.indexOf(selectedHour));
      const minIndex = Math.max(0, MIN_OPTIONS.indexOf(selectedMin));
      const periodIndex = Math.max(0, DAY_SECTION_OPTIONS.indexOf(selectedDaySection));

      hourListRef.current?.scrollToIndex({index: hourIndex, animated: false});
      minListRef.current?.scrollToIndex({index: minIndex, animated: false});
      periodListRef.current?.scrollToIndex({index: periodIndex, animated: false});
    }, 90);

    return () => clearTimeout(timer);
  }, [visible, selectedHour, selectedMin, selectedDaySection]);

  const renderPickerColumn = (label, value, options, setter, ref) => (
    <View style={styles.pickerColumn}>
      <Text style={styles.columnLabel}>{label}</Text>
      <View style={styles.focusBorder}>
        <View style={styles.selectionHighlight} />
        <FlatList
          ref={ref}
          data={options}
          keyExtractor={item => item}
          showsVerticalScrollIndicator={false}
          style={styles.list}
          contentContainerStyle={styles.listContent}
          getItemLayout={(_, index) => ({
            length: ITEM_HEIGHT,
            offset: ITEM_HEIGHT * index,
            index,
          })}
          onScrollToIndexFailed={info => {
            setTimeout(() => {
              ref?.current?.scrollToIndex({
                index: info?.index || 0,
                animated: true,
              });
            }, 100);
          }}
          snapToInterval={ITEM_HEIGHT}
          decelerationRate="fast"
          onMomentumScrollEnd={event => {
            const index = Math.round(
              event.nativeEvent.contentOffset.y / ITEM_HEIGHT,
            );
            if (index >= 0 && index < options.length) {
              setter(options[index]);
            }
          }}
          renderItem={({item}) => (
            <View style={styles.item}>
              <Text
                style={[
                  styles.itemText,
                  item === value && styles.selectedItemText,
                ]}>
                {item}
              </Text>
            </View>
          )}
        />
      </View>
    </View>
  );

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <View style={styles.modalHandle} />
          <Text style={styles.modalTitle}>Select Time</Text>
          <View style={styles.pickerContainer}>
            {renderPickerColumn(
              'Hour',
              selectedHour,
              HOURS_OPTIONS,
              setSelectedHour,
              hourListRef,
            )}
            {renderPickerColumn(
              'Minute',
              selectedMin,
              MIN_OPTIONS,
              setSelectedMin,
              minListRef,
            )}
            {renderPickerColumn(
              'Period',
              selectedDaySection,
              DAY_SECTION_OPTIONS,
              setSelectedDaySection,
              periodListRef,
            )}
          </View>
          <View style={styles.buttonsContainer}>
            <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveButtonText}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.72)',
  },
  modalContent: {
    backgroundColor: '#060D1A',
    width: 332,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#1B2E4F',
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 16,
  },
  modalHandle: {
    width: 56,
    height: 5,
    borderRadius: 8,
    backgroundColor: '#2C3F63',
    alignSelf: 'center',
    marginBottom: 8,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#E6EEFF',
    marginBottom: 14,
  },
  pickerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  pickerColumn: {
    width: '31%',
  },
  columnLabel: {
    fontSize: 12,
    color: '#90A1BF',
    textAlign: 'center',
    marginBottom: 6,
    fontWeight: '700',
  },
  focusBorder: {
    borderWidth: 1.5,
    borderColor: '#2F76F2',
    borderRadius: 12,
    height: ITEM_HEIGHT * 5,
    backgroundColor: '#0C162A',
    overflow: 'hidden',
    position: 'relative',
  },
  selectionHighlight: {
    position: 'absolute',
    top: ITEM_HEIGHT * 2,
    left: 2,
    right: 2,
    height: ITEM_HEIGHT,
    borderRadius: 8,
    backgroundColor: '#173B72',
    borderWidth: 1,
    borderColor: '#2A5DAD',
    opacity: 0.95,
    zIndex: 1,
    pointerEvents: 'none',
  },
  list: {
    height: ITEM_HEIGHT * 5,
    width: '100%',
    zIndex: 2,
  },
  listContent: {
    paddingVertical: ITEM_HEIGHT * 2,
    alignItems: 'center',
  },
  item: {
    width: '100%',
    height: ITEM_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemText: {
    color: '#AAB8D3',
    fontSize: 22,
    fontWeight: '700',
  },
  selectedItemText: {
    color: '#FFFFFF',
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 11,
    paddingHorizontal: 12,
    backgroundColor: '#111A2C',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#2A3957',
    alignItems: 'center',
  },
  saveButton: {
    flex: 1,
    paddingVertical: 11,
    paddingHorizontal: 12,
    backgroundColor: '#1B4D90',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#3A79D4',
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#C0CBDF',
    fontWeight: '700',
    fontSize: 17,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 17,
  },
});

export default TimePickerModal;
