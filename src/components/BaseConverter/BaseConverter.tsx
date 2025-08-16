import React, { useState, useEffect, useCallback, useRef } from 'react';
import './BaseConverter.css';
import BaseInput from '../BaseInput/BaseInput';
import validateInput from '../../utils/validateInput';
import type { Base } from '../../types';
import { BASES } from '../../constants';
import { IconButton, Typography, TextField } from '@mui/material';
import { ContentCopy } from '@mui/icons-material';

interface Props {
  onCalculated: (result: string) => void;
  isHeadingSpaceLow: boolean;
  openSnackbar: (base: string) => void;
}

function baseToBigInt(str: string, base: number): bigint {
  const numbersAndAlphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let result = BigInt(0);
  const upperStr = str.toUpperCase();
  for (const char of upperStr) {
    const value = BigInt(numbersAndAlphabet.indexOf(char));
    if (value < BigInt(0) || value >= BigInt(base)) return BigInt(0);
    result = result * BigInt(base) + value;
  }
  return result;
}

function BaseConverter({
  onCalculated,
  isHeadingSpaceLow,
  openSnackbar,
}: Props) {
  const getBaseName = (base: Base): string => {
    if (base === 0) return '';
    return Object.keys(BASES).filter((key) => BASES[key] === base)[0];
  };
  const [dropDownOneValue, setDropDownOneValue] = useState<Base>(0);
  const [dropDownTwoValue, setDropDownTwoValue] = useState<Base>(0);
  const resultRef = useRef<string>('');
  const [inputValue, setInputValue] = useState('');
  const calculate = useCallback(() => {
    if (!dropDownOneValue || !dropDownTwoValue) return;
    if (!inputValue) {
      resultRef.current = '';
      return onCalculated('');
    }
    if (!validateInput(inputValue, dropDownOneValue))
      return openSnackbar(getBaseName(dropDownOneValue));
    const result = baseToBigInt(inputValue, dropDownOneValue)
      .toString(dropDownTwoValue)
      .toUpperCase();
    resultRef.current = result;
    onCalculated(result);
  }, [
    dropDownOneValue,
    inputValue,
    dropDownTwoValue,
    onCalculated,
    openSnackbar,
  ]);
  useEffect(() => {
    calculate();
  }, [dropDownOneValue, dropDownTwoValue, inputValue, calculate]);

  return (
    <div className="base-converter">
      <IconButton
        className="copy-icon"
        onClick={() =>
          resultRef.current !== ''
            ? navigator.clipboard.writeText(resultRef.current)
            : null
        }
      >
        <ContentCopy />
      </IconButton>
      <Typography
        variant={isHeadingSpaceLow ? 'h5' : 'h4'}
        align="center"
        style={{ userSelect: 'none', marginBottom: '30px' }}
      >
        Base Converter
      </Typography>
      <TextField
        label="Enter a value"
        slotProps={{ htmlInput: { 'aria-label': 'Enter a value' } }}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <div className="base-inputs">
        <BaseInput
          onChange={(value) => setDropDownOneValue(value)}
          value={dropDownOneValue}
        />
        <Typography style={{ fontSize: '1.25rem' }}>to</Typography>
        <BaseInput
          onChange={(value) => setDropDownTwoValue(value)}
          value={dropDownTwoValue}
        />
      </div>
    </div>
  );
}

export default BaseConverter;
