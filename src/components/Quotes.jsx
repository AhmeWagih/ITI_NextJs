import React from 'react';

const Quotes = (quotes) => {
    return (
        <div>
            <h1>Quotes</h1>
            {
               quotes.map((q)=>{
                return <h1 key={q.id}>{q.quote}</h1>
               })
            }
        </div>
    );
};

export default Quotes;