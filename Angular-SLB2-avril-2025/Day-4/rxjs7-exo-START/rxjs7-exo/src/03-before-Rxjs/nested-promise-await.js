/* eslint-disable no-undef,no-unused-vars */

async function promiseRequest(args) {
    return new Promise((resolve, reject) => {
        if (!args) {
            reject(new Error('Whoa! Something went wrong.'));
        } else {
            setTimeout(() => resolve({body: args + ' ' + Math.floor(Math.random() * 10)}), 500);
        }
    });
}

async function nestedPromise() {
    try {
        const response = await promiseRequest('First');
        console.log(response.body);
        const response2 = await promiseRequest('Second');
        console.log(response2.body);
        const response3 = await promiseRequest(null);
        console.log(response3.body);
    } catch (e) {
        console.log('ERROR inside:', e);
        throw e;
    }
}

nestedPromise().catch(e => console.log('ERROR:', e));

// .catch(e => console.log('ERROR:', e)); // catch at the end only
