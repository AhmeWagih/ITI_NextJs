import React from 'react';

const QuoteDetails = (props) => {
    return (
        <div>
            <h1>QuoteDetails</h1>
            <h1>{props.quote}</h1>
        </div>
    );
};

export default QuoteDetails;