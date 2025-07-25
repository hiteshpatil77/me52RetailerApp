import HeaderLeft from '../components/HeaderLeft';
import { NavigationProp, useFocusEffect } from '@react-navigation/native';
import { getNotifications } from '../services/notificattions';
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { useAuth } from '../context/AuthContext';
import { boxShadow, root } from '../styles/styles';
import Loader from '../components/Loader';
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../constant';
import NoDataFound from '../components/NoDataFound';
import SearchInput from '../components/SearchInput';
import ModalME52 from '../components/Modal';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import Forms from '../components/Forms';
import { Button } from '../components/Button';
import AllFilter from '../assets/menu_all.svg';
import AllFilterWhite from '../assets/menu_all_white.svg';
import Uninstalled from '../assets/uninstall.svg';
import ActiveUser from '../assets/active.svg';
import InactiveUser from '../assets/inactive.svg';
import Lockfilter from '../assets/lock_filter.svg';
import LockfilterWhite from '../assets/lock_filter_white.svg';
import Unlockfilter from '../assets/unlock_filter.svg';
import UnlockfilterWhite from '../assets/unlock_filter_white.svg';
import Filter from '../assets/filter.svg';

import { useTheme } from '../theme/ThemeProvider';
import { dateToString, scaleSM } from '../utility/helpers';
import { SCREENS, NotificationStackParamList } from '../navigation/AppNavigator';

interface ListNotificationProps {
  route: any;
  navigation: NavigationProp<any>;
}

type STATUS = 'LOADING' | 'SUCCESS' | 'ERROR' | 'NO_DATA';

const ListNotification = ({ route, navigation }: ListNotificationProps) => {
  const [listNotification, setListNotification] = useState({
    data: [] as Array<any>,
    pageno: 1,
    pagesize: 10,
    sort: 'createdAt',
    sortDirection: -1,
    search: '',
    staus: "pending"
  });
  const [status, setStatus] = useState<STATUS>('SUCCESS');
  const { users } = useAuth();
  const { colors } = useTheme();
  const bottomSheetRef = useRef<BottomSheetModal>(null);
  const snapPoints = useMemo(() => [600], []);
  const [modalData, setModalData] = useState({
    type: '',
    visible: false,
    message: '',
    name: '',
    data: {
      category: '',
      item: '',
    },
  });

  const [filters, setFilters] = useState({
    all: true,
    filter_image_notification: false,
    filter_video_notification: false
  });
  const [errors, setErrors] = useState({});
  const [applyFilters, setApplyFilters] = useState({
    all: true,
    active: false,
    inactive: false,
    locked: false,
    unlocked: false,
    uninstalled: false,
  });

  const fetchNotifications = async (mounted: boolean, applyf = null) => {
    if (mounted) {
      try {
        setStatus('LOADING');

        console.log(" ");
        console.log(" ");
        console.log(" ");
        console.log("filters");
        console.log(filters);
        const response = await getNotifications(
          {
            pageno: listNotification.pageno,
            pagesize: listNotification.pagesize,
            sort: listNotification.sort,
            sortDirection: listNotification.sortDirection,
            search: listNotification.search,
            status: listNotification.staus,
            ...(filters.filter_image_notification ? { filter_image_notification: filters.filter_image_notification } : {}),
            ...(filters.filter_video_notification ? { filter_video_notification: filters.filter_video_notification } : {}),
          },
          users.token,
          applyf,
        );
        console.log('Response of fetch notification ', response?.data?.length);
        if (response && response.success) {
          if (response.data.length === 0) {
            setListNotification(prev => ({ ...prev, data: [] }));
            setStatus('NO_DATA');
          } else {
            setListNotification(prev => ({ ...prev, data: response.data }));
            setStatus('SUCCESS');
          }
        }
      } catch (error) {
        console.log('Error while fetching notifications ', error);
        setStatus('ERROR');
      }
    }
  };

  useFocusEffect(
    useCallback(() => {
      let mounted = true;
      fetchNotifications(mounted);
      return () => {
        mounted = false;
      };
    }, []),
  );

  useLayoutEffect(() => {
    navigation.setOptions({
      title: 'Upcoming Notifications',
      headerTransparent: true,
      headerLeft: () => <HeaderLeft navigation={navigation} />,
    });
  }, [navigation]);

  useEffect(() => {
    let timer = setTimeout(() => fetchNotifications(true), 500);

    return () => {
      clearTimeout(timer)
    }
  }, [listNotification.search, filters]);

  const onFilterChange = (key: string, prevState: boolean) => {
    setApplyFilters(prev => {
      let all = false;
      let count = 0;

      if (key === 'all') {
        all = true;
        for (let p in prev) {
          prev[p as keyof typeof prev] = false;
        }
        return { ...prev, all: all };
      } else {
        if (!prevState) {
          all = false;
        } else {
          for (let pr in prev) {
            if (pr !== 'all' && pr !== key) {
              if (!prev[pr as keyof typeof prev]) {
                count++;
              }
            }
          }
          if (prevState) count++;
          if (Object.keys(prev).length - 1 === count) all = true;
        }
      }

      return { ...prev, [key]: !prevState, all: all };
    });
  };

  const handleApplyFilter = (applyf: any) => {
    bottomSheetRef.current?.close();
    fetchNotifications(true, applyf);
  };

  const openDrawer = () => {
    console.log('Opening drawer ', bottomSheetRef.current);
    bottomSheetRef.current?.present();
  };

  const onConfirm = async (data: { category: string; item: any }) => {
    console.log('User confirmed ', data);
    switch (data.category) {
      case 'delete':
        //Delete customer
        // await deleteCust(data)
        break;

      case 'unlock':
      case 'lock':
        //Lock/Unlock customer

        break;
      default:
        break;
    }
  };

  const openDetailPage = (item: any) => {
    navigation.navigate(SCREENS.AddEditNotification as keyof NotificationStackParamList, {
      notificationId: item._id
    });
  };

  const onSearchInput = (input: string) => {
    console.log('On search input is here ', input);
    setListNotification(prev => ({ ...prev, search: input }));
  };

  const onClose = () => {
    setModalData(prev => ({ ...prev, visible: false, type: '' }));
  };

  const openModal = (type: string, toCall: string, item: any) => {
    let message = 'You won’t be able to revert Customer!';
    let name = 'Delete';

    if (type == 'delete') {
      if (toCall === 'unlock') {
        message = 'You want to unlock the Device !';
        name = 'Yes';
      } else if (toCall == 'lock') {
        message = 'You want to lock the Device !';
        name = 'Yes';
      }
    }

    setModalData(prev => ({
      ...prev,
      visible: true,
      type: type,
      message: message,
      name: name,
      data: { ...prev.data, category: toCall, item: item },
    }));
  };

  const onChangeFilter = (key: string) => {
    console.log("onChangeFilter");
    console.log(filters);
    const prevState = { ...filters }
    for (let prevS in prevState) {
      if (prevS === key) {
        prevState[prevS as keyof typeof prevState] = true
      } else {
        prevState[prevS as keyof typeof prevState] = false
      }
    }
    setFilters({ ...prevState })
  }

  const renderItems = ({ item, index }: any) => {
    let datetime = item.datetime;
    if (datetime) {
      datetime = dateToString(datetime);
    }

    return (
      <View
        style={[
          boxShadow,
          {
            backgroundColor: '#fff',
            marginBottom: 20,
            paddingHorizontal: 15,
          },
        ]}
      >
        <View
          style={[{ flexDirection: 'row', justifyContent: 'space-between' }]}
        >
          <Text
            style={[
              { color: colors.textDarker, fontSize: 14, fontWeight: 600 },
            ]}
          >
            {item.title}
          </Text>
          {/* Chip of image or video */}
          <View
            style={[
              {
                backgroundColor:
                  (item.image && item.image.length != 0) ||
                    (item.video && item.video !== 'false')
                    ? '#F3931454'
                    : 'transparent',
                paddingVertical: 5,
                paddingHorizontal: 15,
                borderRadius: 16,
              },
            ]}
          >
            <Text style={[{ color: colors.orange, fontSize: 9 }]}>
              {item.image && item.image.length != 0
                ? 'Image'
                : item.video && item.video !== 'false'
                  ? 'Video'
                  : ''}
            </Text>
          </View>
        </View>
        <Text
          style={[{ color: colors.textDarker }]}
          numberOfLines={1}
          ellipsizeMode="tail"
        >
          {item.description}
        </Text>
        <View
          style={[
            {
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            },
          ]}
        >
          <Text style={[{ color: colors.textDarker, marginRight: 5 }]}>
            {datetime}
          </Text>
          <View style={[{ width: '50%', flexDirection: 'row', gap: 5 }]}>
            <Button
              title="Edit"
              variant="outline_darker"
              onPress={() => openDetailPage(item)}
              style={{ paddingVertical: 0 }}
            />
            <Button
              title="Delete"
              variant="darker"
              onPress={() => openModal('delete', 'delete', item)}
            />
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={{ marginHorizontal: 15, marginTop: "20%", flex: 1 }}>
      <View style={{ flex: 1 }}>
        <View
          style={{
            alignItems: 'center',
          }}
        >
          <View style={{ flexDirection: 'row', marginBottom: 15, justifyContent: 'space-between', width: "100%" }}>
            <TouchableOpacity onPress={() => onChangeFilter("all")} disabled={filters.all}>
              <View style={[boxShadow, { backgroundColor: "#fff", width: 55, borderColor: filters.all ? colors.orange : '', borderWidth: filters.all ? 1 : 0 }]}>
                <Text style={[styles.filterTextStyle, { color: filters.all ? colors.orange : colors.textDarker }]}>All</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => onChangeFilter("filter_image_notification")} disabled={filters.filter_image_notification}>
              <View style={[boxShadow, { backgroundColor: "#fff", width: 120, borderColor: filters.filter_image_notification ? colors.orange : '', borderWidth: filters.filter_image_notification ? 1 : 0 }]}>
                <Text style={[{ color: filters.filter_image_notification ? colors.orange : colors.textDarker }, styles.filterTextStyle]}>Images</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => onChangeFilter("filter_video_notification")} disabled={filters.filter_video_notification}>
              <View style={[boxShadow, { backgroundColor: "#fff", width: 120, borderColor: filters.filter_video_notification ? colors.orange : '', borderWidth: filters.filter_video_notification ? 1 : 0 }]}>
                <Text style={[{ color: filters.filter_video_notification ? colors.orange : colors.textDarker }, styles.filterTextStyle]}>Videos</Text>
              </View>
            </TouchableOpacity>
          </View>
          <SearchInput
            placeholder={'Search Notifications'}
            leftIcon={true}
            onSearchInput={value => onSearchInput(value)}
            value={listNotification.search}
          />
        </View>

        {status == 'ERROR' && (
          <View style={[styles.loaderContainer]}>
            <NoDataFound />
          </View>
        )}

        {status == 'LOADING' && (
          // <View style={[styles.loaderContainer]}>
          //     <ActivityIndicator size="large" color={colors.primary} />
          // </View>
          <Loader center={true} />
        )}

        {status === 'NO_DATA' && (
          <View style={[styles.loaderContainer]}>
            <NoDataFound />
          </View>
        )}
        {status === 'SUCCESS' && (
          <FlatList
            data={listNotification.data}
            renderItem={renderItems}
            keyExtractor={item => item._id}
            style={{ height: '90%', marginTop: 20 }}
          // onEndReachedThreshold={0.6}
          // onEndReached={handleLoadMore}
          // ListFooterComponent={renderFooter}
          />
        )}
      </View>
      <ModalME52
        type={modalData.type as any}
        onClose={onClose}
        onSuccess={toCall => onConfirm(toCall)}
        message={modalData.message}
        name={modalData.name}
        visible={modalData.visible}
        data={modalData.data}
      />
      {/* <BottomSheetModal
                ref={bottomSheetRef} */}
      {/* // onChange={handleOnChanges} */}
      {/* index={0}
                snapPoints={snapPoints}
                enablePanDownToClose={true}
            > */}
      {/* <BottomSheetView style={{flex: 1, marginHorizontal: 25}}> */}
      {/* <Text style={{color: colors.text}}>Yayyy!!! drawer open</Text> */}
      {/* <View>
                        
                    </View>
                    <View style={[styles.filterRow]}>
                        <TouchableOpacity onPress={() => onFilterChange("all", applyFilters.all)} style={[styles.filterContent, boxShadow, {backgroundColor: applyFilters.all ? colors.orange : '#fff'}]} activeOpacity={0.8}>
                            <Text style={[{color: applyFilters.all ? "#fff" : colors.textDarker, lineHeight: 24}, styles.margin6]}>All</Text>
                            {applyFilters.all ?  <AllFilterWhite/> : <AllFilter stroke={applyFilters.all ? "#fff" : colors.textDarker}  strokeWidth={100} />}
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.filterContent, boxShadow, {backgroundColor: applyFilters.uninstalled ? colors.orange : '#fff'}]} onPress={() => onFilterChange("uninstalled", applyFilters.uninstalled)}>
                            <Text style={[{color: applyFilters.uninstalled ? "#fff" : colors.textDarker}, styles.margin6]}>Uninstalled</Text>
                            <Uninstalled strokeWidth={100} stroke={applyFilters.uninstalled ? "#fff" : colors.textDarker} />
                        </TouchableOpacity>
                    </View>
                    <View style={[styles.filterRow]}>
                        <TouchableOpacity onPress={() => onFilterChange("active", applyFilters.active)} style={[styles.filterContent, boxShadow, {backgroundColor: applyFilters.active ? colors.orange : '#fff'}]} activeOpacity={0.8}>
                            <Text style={[{color: applyFilters.active ? "#fff" : colors.textDarker, lineHeight: 24}]}>Active</Text>
                            <ActiveUser stroke={applyFilters.active ? "#fff" : colors.textDarker} strokeWidth={100} />
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.filterContent, boxShadow, {backgroundColor: applyFilters.inactive ? colors.orange : '#fff'}]} onPress={() => onFilterChange("inactive", applyFilters.inactive)}>
                            <Text style={[{color: applyFilters.inactive ? "#fff" : colors.textDarker}]}>Inactive</Text>
                            <InactiveUser stroke={applyFilters.inactive ? "#fff" : colors.textDarker} strokeWidth={100}/>
                        </TouchableOpacity>
                    </View>
                    <View style={[styles.filterRow]}>
                        <TouchableOpacity onPress={() => onFilterChange("locked", applyFilters.locked)} style={[styles.filterContent, boxShadow, {backgroundColor: applyFilters.locked ? colors.orange : '#fff'}]} activeOpacity={0.8}>
                            <Text style={[{color: applyFilters.locked ? "#fff" : colors.textDarker, lineHeight: 24}]}>Locked</Text>
                            {applyFilters.locked ? <LockfilterWhite/> : <Lockfilter color={colors.textDark} /> }
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.filterContent, boxShadow, {backgroundColor: applyFilters.unlocked ? colors.orange : '#fff'}]} onPress={() => onFilterChange("unlocked", applyFilters.unlocked)}>
                            <Text style={[{color: applyFilters.unlocked ? "#fff" : colors.textDarker}]}>Unlocked</Text>
                            {applyFilters.unlocked ? <UnlockfilterWhite/> : <Unlockfilter />}
                        </TouchableOpacity>
                    </View>
                    <Forms formFields={filters} formState={filters} setFormState={setFilters} errors={errors} setErrors={setErrors}/>
                    <Button variant="darker" title="Apply" onPress={() => handleApplyFilter(applyFilters)} fullWidth={true} /> */}
      {/* </BottomSheetView>
            </BottomSheetModal> */}
    </View>
  );
};

const styles = StyleSheet.create({
  loader: {
    alignItems: 'center',
    height: SCREEN_HEIGHT,
  },
  loaderContainer: {
    // flex: 1,
    height: SCREEN_HEIGHT - 200,
    width: SCREEN_WIDTH,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noData: {
    fontSize: 18,
    fontWeight: 600,
  },
  card: {
    marginTop: 5,
    marginBottom: 5,
    marginLeft: 0,
    marginRight: 0,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  imageCard: {
    // shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0.8,
    shadowRadius: 12,
    elevation: 10,
    shadowColor: '#00000040',
    borderRadius: 18,
    // borderColor: 'black'
  },
  name: {
    fontSize: 18,
    fontWeight: 500,
    paddingBottom: 5,
  },
  cardContainer: {
    // flexDirection: 'row',
    // justifyContent: "space-between"
  },
  buttonContainer: {
    flexDirection: 'row',
  },
  image: {
    width: 55,
    height: 55,
    borderRadius: 5,
    marginRight: '5%',
  },
  contentContainer: {
    flexDirection: 'row',
  },
  shareIcon: {
    position: 'absolute',
    right: '-30%',
    top: '-10%',
  },
  button: {
    width: 90,
    height: 38,
    paddingTop: 5,
    paddingBottom: 5,
    paddingLeft: 5,
    paddingRight: 0,
    justifyContent: 'center',
    marginRight: 4,
  },
  buttonOrange: {
    width: 110,
    height: 38,
    paddingTop: 5,
    paddingBottom: 5,
    paddingLeft: 5,
    paddingRight: 0,
    justifyContent: 'center',
    marginRight: 4,
  },
  filterContent: {
    width: 150,
    height: 55,
    backgroundColor: '#fff',
    flexDirection: 'row',
    paddingLeft: 20,
    justifyContent: 'space-between',
  },
  margin6: {
    marginRight: 6,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 14,
    marginBottom: 20,
    alignItems: 'center',
  },
  filterTextStyle: {
    textAlign: 'center', fontSize: 16,
    fontWeight: 600
  }
});

export default ListNotification;
