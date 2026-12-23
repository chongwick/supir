let group_name = ['my_group_', 98765].join('');
let re_pattern = [('\u1234' + '(?<' + group_name + '>a+)').slice(1)].join('');

let re = new RegExp(re_pattern);
let match = re.exec('aaa');

// 2. Create k2 (1-byte) and cons (1-byte ConsString)
let k2 = ['my_group_', 98765].join('');
let cons = k2 + 'c'.repeat(20);

// 3. Internalize k2
let dummy = {};
dummy[k2] = 1;

// 4. Trigger crash
createExternalizableString(cons);
