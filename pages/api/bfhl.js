export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ is_success: false, error: 'Only POST allowed' });
  }

  try {
    const { data } = req.body;

    if (!Array.isArray(data)) {
      throw new Error('Input data must be an array');
    }

    const userFullName = 'john_doe';
    const birthDate = '17091999';
    const email = 'john@xyz.com';
    const rollNumber = 'ABCD123';

    let evenNumbers = [];
    let oddNumbers = [];
    let alphabets = [];
    let specialCharacters = [];
    let sumNumbers = 0;
    let allAlphabetsForConcat = [];

    // Process each item in the input array as a whole
    data.forEach(item => {
      const strItem = String(item);

      // If item is a number string (only digits)
      if (/^\d+$/.test(strItem)) {
        const num = parseInt(strItem, 10);
        if (num % 2 === 0) {
          evenNumbers.push(strItem);
        } else {
          oddNumbers.push(strItem);
        }
        sumNumbers += num;
      }
      // If item has only alphabets (like 'a', 'ABcD')
      else if (/^[a-zA-Z]+$/.test(strItem)) {
        alphabets.push(strItem.toUpperCase());
        allAlphabetsForConcat.push(strItem);
      }
      // Otherwise, treat as special character(s)
      else if (strItem.trim() !== '') {
        specialCharacters.push(strItem);
      }
    });

    // Create concat_string: reverse alphabetical strings, alternating caps starting uppercase
    // Flatten all alphabets strings into characters
    const allAlphaChars = allAlphabetsForConcat.join('');
    const reversedChars = allAlphaChars.split('').reverse();

    let concatString = '';
    reversedChars.forEach((ch, idx) => {
      concatString += idx % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase();
    });

    return res.status(200).json({
      is_success: true,
      user_id: `${userFullName}_${birthDate}`,
      email: email,
      roll_number: rollNumber,
      odd_numbers: oddNumbers,
      even_numbers: evenNumbers,
      alphabets: alphabets,
      special_characters: specialCharacters,
      sum: sumNumbers.toString(),
      concat_string: concatString,
    });
  } catch (error) {
    return res.status(400).json({ is_success: false, error: error.message });
  }
}
