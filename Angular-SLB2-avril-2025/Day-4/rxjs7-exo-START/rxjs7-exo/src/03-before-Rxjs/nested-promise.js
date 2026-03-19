/* eslint-disable no-undef,no-unused-vars */

function promiseRequest(args) {
    return new Promise((resolve, reject) => {
        if (!args) {
            reject(new Error('Whoa! Something went wrong.'));
        } else {
            const data = {body: args + ' ' + Math.floor(Math.random() * 10)};
            setTimeout(() => resolve(data), 500);
        }
    });
}


function nestedPromise() {

    promiseRequest('First')
      .then(response => console.log(response.body))
      .then(() => promiseRequest('Second'))
      .then(response => console.log(response.body))
      .then(() => promiseRequest(null))
      .then(response => console.log(response.body))
      .catch(e => console.log('ERROR:', e));


}

// Execute
nestedPromise();
