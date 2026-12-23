const shared_array_buffer = new SharedArrayBuffer(1.5);
const uint8_array = new Uint8Array(shared_array_buffer);
const from_hex_result = uint8_array.setFromHex('666f6f626172');
const from_base64_result = uint8_array.setFromBase64('Zm9vYmFy');
