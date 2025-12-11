const userData = {
    email: 'test.customer@test.com',
    name: 'John Doe',
    phoneNumber: '+37060000000',
    comment: 'No'
};

const notValidUserData = {
    email: 'test.customer.com',
    name: '   ',
    phoneNumber: '   ',
    comment: '   '
};

module.exports = {
    userData,
    notValidUserData,
};