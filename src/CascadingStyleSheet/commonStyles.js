import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  mainView: {flex: 1, backgroundColor: '#fff'},
  topView: {paddingTop: 10},
  label: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
  },
  sectionStyle: {
    width: '100%',
    padding: 20,
    paddingTop: 3,
    paddingBottom: 0,
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },
  inputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
  },
  errorText: {
    fontSize: 12,
    color: 'red',
    paddingLeft: 20,
    paddingTop: 0,
    paddingBottom: 5,
  },
  createSectionStyle: {
    width: '100%',
    borderRadius: 15,
    padding: 20,
    paddingTop: 0,
    paddingBottom: 10,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
  },
  createButton: {
    backgroundColor: '#0D59A9',
    width: '100%',
    height: 40,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  createButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
  SectionStyle: {
    width: '100%',
    padding: 20,
    paddingTop: 3,
    paddingBottom: 0,
  },
  dateInputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
  },
  width50: {
    width: '50%',
  },
  width100: {
    width: '100%',
    flex: 1,
    flexDirection: 'row',
  },
  overallInputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 40,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  overallInputStyles: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 40,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor:"lightgrey"
  },
  mainDiv: {
    flex: 1,
    backgroundColor: '#fff',
  },
});

export {styles};
