import styled from 'styled-components/native';
import { COLORS, FONTS, SIZES } from '../../../constants';

export const Container = styled.View
  flex: 1;
  background-color: ;
;

export const LoadingContainer = styled.View
  flex: 1;
  justify-content: center;
  align-items: center;
  background-color: ;
;

export const LoadingText = styled.Text
  font-size: 18px;
  color: ;
  font-family: ;
;

export const ReelContainer = styled.View
  width: 100%;
  height: 100%;
  position: relative;
;

export const ReelInfo = styled.View
  position: absolute;
  bottom: 100px;
  left: px;
  right: 80px;
  z-index: 1;
;

export const ReelTitle = styled.Text
  font-size: 18px;
  font-weight: bold;
  color: ;
  margin-bottom: px;
  font-family: ;
  text-shadow-color: rgba(0, 0, 0, 0.5);
  text-shadow-offset: 1px 1px;
  text-shadow-radius: 2px;
;

export const ReelDescription = styled.Text
  font-size: 14px;
  color: ;
  margin-bottom: px;
  font-family: ;
  text-shadow-color: rgba(0, 0, 0, 0.5);
  text-shadow-offset: 1px 1px;
  text-shadow-radius: 2px;
;

export const AuthorName = styled.Text
  font-size: 16px;
  font-weight: bold;
  color: ;
  font-family: ;
  text-shadow-color: rgba(0, 0, 0, 0.5);
  text-shadow-offset: 1px 1px;
  text-shadow-radius: 2px;
;

export const UploadFab = styled.TouchableOpacity
  position: absolute;
  bottom: 100px;
  right: px;
  width: 56px;
  height: 56px;
  border-radius: 28px;
  background-color: ;
  justify-content: center;
  align-items: center;
  elevation: 8;
  shadow-color: #000;
  shadow-offset: 0px 4px;
  shadow-opacity: 0.3;
  shadow-radius: 4px;
;

export const UploadFabIcon = styled.Text
  font-size: 24px;
;
