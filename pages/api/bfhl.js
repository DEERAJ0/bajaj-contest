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

    // Flatten data by splitting strings into characters
    const expandedData = data.flatMap(item => String(item).split(''));

    expandedData.forEach(ch => {
      if (/\d/.test(ch)) {
        // It's a digit
        const num = parseInt(ch, 10);
        num % 2 === 0 ? evenNumbers.push(ch) : oddNumbers.push(ch);
        sumNumbers += num;
      } else if (/[a-zA-Z]/.test(ch)) {
        alphabets.push(ch.toUpperCase());
        allAlphabetsForConcat.push(ch);
      } else if (ch.trim() !== '') {
        // Special characters excluding spaces
        specialCharacters.push(ch);
      }
    });

    // Create concat_string: reverse alphabetical chars, alternating caps starting uppercase
    const reversedChars = allAlphabetsForConcat.reverse();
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
