import React, { useState } from 'react';
import BpkButton from '@skyscanner/backpack-web/bpk-component-button';
import BpkText from '@skyscanner/backpack-web/bpk-component-text';
import './App.scss';

import { cssModules } from '@skyscanner/backpack-web/bpk-react-utils';
import STYLES from './App.scss';

const getClassName = cssModules(STYLES);

const App = () => {
  const [selectedDate, setSelectedDate] = useState('');

  const handleDateChange = (e) => {
    setSelectedDate(e.target.value);
  };

  const formatDisplayDate = (dateString) => {
    if (!dateString) return 'None';
    const date = new Date(dateString + 'T00:00:00');
    return date.toDateString();
  };

  return (
    <div className={getClassName('App')}>
      <header className={getClassName('App__header')}>
        <div className={getClassName('App__header-inner')}>
          <div className={getClassName('App__header-content')}>
            <BpkText
              tagName="h1"
              textStyle="xxl"
              className={getClassName('App__heading')}
            >
              ✈️ Flight Schedule
            </BpkText>
            <BpkText
              tagName="p"
              textStyle="lg"
              className={getClassName('App__subtitle')}
            >
              Book your perfect flight dates
            </BpkText>
          </div>
        </div>
      </header>

      <main className={getClassName('App__main')}>
        <div className={getClassName('App__card')}>
          <div className={getClassName('App__form-group')}>
            <label htmlFor="date-picker" className={getClassName('App__label')}>
              <BpkText tagName="span" textStyle="lg">
                📅 Select Your Departure Date
              </BpkText>
            </label>
            <input
              id="date-picker"
              type="date"
              value={selectedDate}
              onChange={handleDateChange}
              className={getClassName('App__date-input')}
            />
          </div>

          <div className={getClassName('App__result-section')}>
            <div className={getClassName('App__result-card')}
              style={{
                opacity: selectedDate ? 1 : 0.5,
                transition: 'opacity 0.3s ease'
              }}
            >
              <BpkText tagName="p" className={getClassName('App__result-label')}>
                Your Selected Date:
              </BpkText>
              <BpkText
                tagName="p"
                textStyle="lg"
                className={getClassName('App__result-date')}
              >
                {formatDisplayDate(selectedDate) || '—'}
              </BpkText>
            </div>
          </div>

          <div className={getClassName('App__button-group')}>
            <BpkButton
              onClick={() => {
                if (selectedDate) {
                  alert(`Flight booked for ${formatDisplayDate(selectedDate)}!`);
                } else {
                  alert('Please select a date first!');
                }
              }}
              className={getClassName('App__button')}
            >
              Continue Booking
            </BpkButton>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;

