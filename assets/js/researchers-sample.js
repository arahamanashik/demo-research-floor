/* Research Floor — sample researcher data for the interactive globe (home-globe.html).
   CONCEPT DATA ONLY: every person and institution below is fictional. Keyed by ISO 3166-1 numeric id,
   matching the ids in world-atlas countries-110m.json. In production this would come from the API
   (public researcher profiles grouped by country).

   Full entry:  id: { region, city, at: [lon, lat], r: researchers, p: publications, i: institutes,
                      people: [[name, position, affiliation, subject, publications], …] }
   Count-only:  id: { region, r, p, i }   — researchers exist but no public profiles to list yet. */
window.RF_RESEARCHERS = {
  '050': { region: 'South Asia', city: 'Dhaka', at: [90.41, 23.81], r: 214, p: 612, i: 9, hq: true, people: [
    ['Dr. Farzana Haque', 'Senior Research Consultant', 'Delta University, Dhaka', 'Textile', 14],
    ['Tahmid Chowdhury', 'Research Fellow', 'Chattogram Institute of Technology', 'ICT', 11],
    ['Rafiq Ahmed', 'Research Executive Associate', 'Meghna Institute of Finance', 'Banking and Finance', 9],
    ['Nusrat Jahan', 'Associate Research Fellow', 'Delta University, Dhaka', 'Agriculture', 6],
    ['Imran Hossain', 'Associate Research Fellow', 'Sundarbans Health Research Centre', 'Medical Science', 4]] },
  '356': { region: 'South Asia', city: 'Bengaluru', at: [77.59, 12.97], r: 146, p: 388, i: 7, people: [
    ['Dr. Arjun Mehta', 'Senior Research Consultant', 'Western India School of Management', 'Business Studies', 16],
    ['Dr. Priya Nair', 'Research Fellow', 'Kerala Coastal Studies Centre', 'Economics', 10],
    ['Priya Raman', 'Research Executive Associate', 'Deccan Institute of Technology', 'ICT', 7],
    ['Kavya Iyer', 'Associate Research Fellow', 'Madras Institute of Mathematics', 'Mathematics', 3]] },
  '586': { region: 'South Asia', city: 'Lahore', at: [74.36, 31.52], r: 48, p: 97, i: 3, people: [
    ['Dr. Bilal Ansari', 'Senior Research Consultant', 'Karakoram Institute of Physics', 'Physics', 12],
    ['Dr. Ayesha Qureshi', 'Research Fellow', 'Indus Valley University', 'Psychology', 8],
    ['Hamza Malik', 'Associate Research Fellow', 'Punjab School of Commerce', 'Marketing Studies', 3]] },
  '524': { region: 'South Asia', city: 'Kathmandu', at: [85.32, 27.72], r: 22, p: 41, i: 1, people: [
    ['Dr. Bikash Shrestha', 'Research Fellow', 'Kathmandu Valley Research Centre', 'Social Awareness', 7],
    ['Sita Gurung', 'Associate Research Fellow', 'Himalayan Tourism Institute', 'Tourism', 4],
    ['Anil Thapa', 'Research Executive Associate', 'Himalayan Tourism Institute', 'Tourism', 2]] },
  '144': { region: 'South Asia', city: 'Colombo', at: [79.86, 6.93], r: 19, p: 36, i: 1, people: [
    ['Dr. Nimal Perera', 'Research Fellow', 'Lanka Institute of Plantation Studies', 'Agriculture', 9],
    ['Kasun Jayawardena', 'Research Executive Associate', 'Lanka Institute of Plantation Studies', 'FMCG', 3],
    ['Tharushi Fernando', 'Associate Research Fellow', 'Colombo School of Economics', 'Economics', 2]] },
  '458': { region: 'Southeast Asia', city: 'Kuala Lumpur', at: [101.69, 3.14], r: 41, p: 88, i: 2, people: [
    ['Dr. Aisyah Rahman', 'Senior Research Consultant', 'Straits University', 'Banking and Finance', 13],
    ['Dr. Ravi Subramaniam', 'Research Fellow', 'Peninsula Institute of Chemistry', 'Chemistry', 10],
    ['Wei Jie Tan', 'Associate Research Fellow', 'Straits University', 'Statistics', 4]] },
  '360': { region: 'Southeast Asia', city: 'Jakarta', at: [106.85, -6.21], r: 37, p: 70, i: 2, people: [
    ['Dr. Putri Wulandari', 'Research Fellow', 'Nusantara University', 'Marketing Studies', 8],
    ['Dewi Lestari', 'Research Executive Associate', 'Nusantara University', 'Tourism', 5],
    ['Agus Santoso', 'Associate Research Fellow', 'Java Institute of Agriculture', 'Agriculture', 3]] },
  '764': { region: 'Southeast Asia', city: 'Bangkok', at: [100.50, 13.76], r: 18, p: 33, i: 1, people: [
    ['Dr. Pim Chaiyaporn', 'Senior Research Consultant', 'Siam Medical Research Centre', 'Medical Science', 11],
    ['Dr. Somchai Wongsakul', 'Research Fellow', 'Chao Phraya Institute', 'Tourism', 6],
    ['Nattaya Srisuk', 'Associate Research Fellow', 'Chao Phraya Institute', 'FMCG', 2]] },
  '392': { region: 'East Asia', city: 'Tokyo', at: [139.69, 35.69], r: 34, p: 96, i: 2, people: [
    ['Dr. Yuki Tanaka', 'Principal Research Fellow', 'Kyoto Institute of Physics', 'Physics', 27],
    ['Dr. Kenji Mori', 'Research Fellow', 'Kanto University of Commerce', 'Marketing Studies', 12],
    ['Haruto Sato', 'Associate Research Fellow', 'Kanto University of Commerce', 'Statistics', 3]] },
  '410': { region: 'East Asia', city: 'Seoul', at: [126.98, 37.57], r: 29, p: 81, i: 2, people: [
    ['Dr. Sarah Kim', 'Research Fellow', 'Northbridge University', 'Economics', 18],
    ['Dr. Minjun Park', 'Senior Research Consultant', 'Han River Institute of Technology', 'ICT', 15],
    ['Jiwoo Lee', 'Associate Research Fellow', 'Northbridge University', 'Psychology', 2]] },
  '156': { region: 'East Asia', city: 'Shanghai', at: [121.47, 31.23], r: 33, p: 79, i: 2, people: [
    ['Dr. Li Wei', 'Senior Research Consultant', 'Yangtze Institute of Textiles', 'Textile', 17],
    ['Chen Xiaoling', 'Research Fellow', 'Pearl River School of Business', 'Business Studies', 9],
    ['Zhang Hao', 'Associate Research Fellow', 'Yangtze Institute of Textiles', 'Chemistry', 3]] },
  '682': { region: 'Middle East', city: 'Riyadh', at: [46.68, 24.71], r: 26, p: 52, i: 1, people: [
    ['Dr. Faisal Al-Qahtani', 'Senior Research Consultant', 'Najd University', 'Chemistry', 14],
    ['Noura Al-Otaibi', 'Research Fellow', 'Najd University', 'Statistics', 6],
    ['Khalid Al-Ghamdi', 'Associate Research Fellow', 'Red Sea Institute of Business', 'Business Studies', 2]] },
  '784': { region: 'Middle East', city: 'Dubai', at: [55.27, 25.20], r: 24, p: 47, i: 1, people: [
    ['Dr. Hassan Al-Mazrouei', 'Global Research Ambassador', 'Emirates Innovation Lab', 'ICT', 13],
    ['Dr. Layla Mansour', 'Research Fellow', 'Gulf School of Management', 'Business Studies', 9],
    ['Rahul Menon', 'Research Executive Associate', 'Gulf School of Management', 'FMCG', 4]] },
  '422': { region: 'Middle East', city: 'Beirut', at: [35.50, 33.89], r: 12, p: 26, i: 1, people: [
    ['Dr. Karim Nassar', 'Senior Research Consultant', 'Cedar Institute of Economics', 'Economics', 15],
    ['Lina Haddad', 'Research Fellow', 'Levant Business School', 'Marketing Studies', 7],
    ['Maya Khoury', 'Associate Research Fellow', 'Cedar Institute of Economics', 'Psychology', 2]] },
  '792': { region: 'Middle East & Europe', city: 'Istanbul', at: [28.98, 41.01], r: 21, p: 44, i: 1, people: [
    ['Dr. Mert Kaya', 'Senior Research Consultant', 'Bosphorus Institute of Textiles', 'Mathematics', 12],
    ['Dr. Elif Yılmaz', 'Research Fellow', 'Bosphorus Institute of Textiles', 'Textile', 8],
    ['Emre Demir', 'Associate Research Fellow', 'Anatolia School of Business', 'Marketing Studies', 3]] },
  '566': { region: 'West Africa', city: 'Lagos', at: [3.38, 6.52], r: 38, p: 73, i: 2, people: [
    ['Dr. Amina Yusuf', 'Senior Research Consultant', 'Lagos Research Institute', 'Medical Science', 21],
    ['Dr. Funmilayo Adeyemi', 'Research Fellow', 'Lagos Research Institute', 'Social Awareness', 9],
    ['Chinedu Okafor', 'Associate Research Fellow', 'Lagoon City University', 'ICT', 3]] },
  '288': { region: 'West Africa', city: 'Accra', at: [-0.19, 5.60], r: 16, p: 31, i: 1, people: [
    ['Dr. Kwame Mensah', 'Research Fellow', 'Gold Coast School of Economics', 'Banking and Finance', 11],
    ['Kofi Asante', 'Research Executive Associate', 'Volta Agricultural Institute', 'Agriculture', 4],
    ['Abena Owusu', 'Associate Research Fellow', 'Gold Coast School of Economics', 'Economics', 2]] },
  '404': { region: 'East Africa', city: 'Nairobi', at: [36.82, -1.29], r: 27, p: 58, i: 1, people: [
    ['Dr. Achieng Odhiambo', 'Senior Research Consultant', 'Savannah University', 'Agriculture', 14],
    ['Dr. Grace Wanjiru', 'Research Fellow', 'Rift Valley Health Institute', 'Medical Science', 10],
    ['Brian Otieno', 'Associate Research Fellow', 'Savannah University', 'Statistics', 3]] },
  '818': { region: 'North Africa', city: 'Cairo', at: [31.24, 30.04], r: 23, p: 49, i: 1, people: [
    ['Dr. Mona Ibrahim', 'Senior Research Consultant', 'Alexandria School of Tourism', 'Tourism', 13],
    ['Dr. Yasmin Farouk', 'Research Fellow', 'Nile Institute of Science', 'Chemistry', 9],
    ['Ahmed Samir', 'Associate Research Fellow', 'Nile Institute of Science', 'Physics', 3]] },
  '710': { region: 'Southern Africa', city: 'Johannesburg', at: [28.05, -26.20], r: 19, p: 40, i: 1, people: [
    ['Pieter van der Merwe', 'Senior Research Consultant', 'Cape Institute of Mathematics', 'Mathematics', 15],
    ['Dr. Thandiwe Nkosi', 'Research Fellow', 'Highveld University', 'Social Awareness', 8],
    ['Lerato Mokoena', 'Associate Research Fellow', 'Highveld University', 'Psychology', 2]] },
  '826': { region: 'Northern Europe', city: 'London', at: [-0.13, 51.51], r: 42, p: 131, i: 3, people: [
    ['Dr. Hannah Clarke', 'Principal Research Fellow', 'Meridian College London', 'Psychology', 24],
    ['Dr. Oliver Bennett', 'Global Research Ambassador', 'Thames Institute of Statistics', 'Statistics', 19],
    ['James Whitfield', 'Research Fellow', 'Meridian College London', 'Economics', 10]] },
  '276': { region: 'Western Europe', city: 'Berlin', at: [13.40, 52.52], r: 31, p: 84, i: 2, people: [
    ['Dr. Katrin Becker', 'Senior Research Consultant', 'Spree Institute of Physics', 'Physics', 16],
    ['Dr. Lena Hoffmann', 'Research Fellow', 'Spree Institute of Physics', 'Mathematics', 9],
    ['Jonas Weber', 'Associate Research Fellow', 'Rhine School of Business', 'FMCG', 3]] },
  '208': { region: 'Northern Europe', city: 'Copenhagen', at: [12.57, 55.68], r: 9, p: 22, i: 1, people: [
    ['Dr. Peter Olsen', 'Senior Research Consultant', 'Nordic Institute for Food Systems', 'Agriculture', 17],
    ['Dr. Mikkel Jensen', 'Research Fellow', 'Øresund School of Economics', 'Economics', 8],
    ['Freja Nielsen', 'Associate Research Fellow', 'Nordic Institute for Food Systems', 'Statistics', 2]] },
  '724': { region: 'Southern Europe', city: 'Madrid', at: [-3.70, 40.42], r: 17, p: 39, i: 1, people: [
    ['Dr. Lucía Martín', 'Senior Research Consultant', 'Iberian School of Economics', 'Tourism', 13],
    ['Tomás Herrera', 'Research Fellow', 'Iberian School of Economics', 'Economics', 9],
    ['Pablo Ruiz', 'Associate Research Fellow', 'Mediterranean Textile Institute', 'Textile', 2]] },
  '380': { region: 'Southern Europe', city: 'Rome', at: [12.50, 41.90], r: 14, p: 34, i: 1, people: [
    ['Dr. Marco Bianchi', 'Senior Research Consultant', 'Tiber School of Finance', 'Economics', 15],
    ['Elena Rossi', 'Research Fellow', 'Tiber School of Finance', 'Banking and Finance', 8],
    ['Giulia Romano', 'Associate Research Fellow', 'Apennine Tourism Institute', 'Tourism', 2]] },
  '100': { region: 'Eastern Europe', city: 'Sofia', at: [23.32, 42.70], r: 8, p: 23, i: 1, people: [
    ['Dr. Elena Petrova', 'Principal Research Fellow', 'Sofia Institute of Chemistry', 'Chemistry', 26],
    ['Maria Georgieva', 'Research Executive Associate', 'Balkan School of Business', 'Business Studies', 4],
    ['Ivan Dimitrov', 'Associate Research Fellow', 'Sofia Institute of Chemistry', 'Chemistry', 3]] },
  '840': { region: 'North America', city: 'New York', at: [-74.01, 40.71], r: 58, p: 164, i: 4, people: [
    ['Dr. Michael Carter', 'Principal Research Fellow', 'Eastbrook University', 'Statistics', 29],
    ['Dr. Sofia Alvarez', 'Senior Research Consultant', 'Pacific Coast University', 'Marketing Studies', 14],
    ['Dr. Jasmine Brooks', 'Research Fellow', 'Eastbrook University', 'Psychology', 11],
    ['Ethan Walsh', 'Associate Research Fellow', 'Lakeshore University', 'ICT', 4]] },
  '124': { region: 'North America', city: 'Toronto', at: [-79.38, 43.65], r: 22, p: 57, i: 1, people: [
    ['Dr. Noah Fraser', 'Senior Research Consultant', 'Northern Lights School of Business', 'Business Studies', 13],
    ['Dr. Claire Tremblay', 'Research Fellow', 'Maplewood University', 'Medical Science', 10],
    ['Arjun Singh', 'Associate Research Fellow', 'Maplewood University', 'ICT', 3]] },
  '076': { region: 'Latin America', city: 'São Paulo', at: [-46.63, -23.55], r: 24, p: 51, i: 1, people: [
    ['Dr. Beatriz Lima', 'Senior Research Consultant', 'Paulista School of Marketing', 'Marketing Studies', 12],
    ['Dr. Ana Souza', 'Research Fellow', 'Atlântica University', 'Agriculture', 9],
    ['Rafael Costa', 'Associate Research Fellow', 'Atlântica University', 'Economics', 3]] },
  '484': { region: 'Latin America', city: 'Mexico City', at: [-99.13, 19.43], r: 13, p: 27, i: 1, people: [
    ['Dr. Diego Morales', 'Senior Research Consultant', 'Sierra Madre School of Physics', 'Physics', 11],
    ['Dr. Alejandro Ramírez', 'Research Fellow', 'Valle de México Institute', 'Tourism', 7],
    ['Valeria Cruz', 'Associate Research Fellow', 'Valle de México Institute', 'Social Awareness', 2]] },
  '036': { region: 'Oceania', city: 'Sydney', at: [151.21, -33.87], r: 20, p: 53, i: 1, people: [
    ['Dr. Mei Ling Chua', 'Senior Research Consultant', 'Coral Sea Institute of Medicine', 'Medical Science', 14],
    ['Dr. Olivia Harper', 'Research Fellow', 'Harbourside University', 'Tourism', 10],
    ['Jack Thompson', 'Associate Research Fellow', 'Harbourside University', 'Statistics', 3]] },

  /* Count-only countries: researchers are registered, but none has a public profile yet. */
  '064': { region: 'South Asia', r: 4, p: 6, i: 0 },
  '104': { region: 'Southeast Asia', r: 6, p: 9, i: 0 },
  '704': { region: 'Southeast Asia', r: 9, p: 15, i: 1 },
  '608': { region: 'Southeast Asia', r: 11, p: 19, i: 1 },
  '116': { region: 'Southeast Asia', r: 3, p: 4, i: 0 },
  '364': { region: 'Middle East', r: 7, p: 12, i: 0 },
  '368': { region: 'Middle East', r: 4, p: 6, i: 0 },
  '400': { region: 'Middle East', r: 6, p: 10, i: 0 },
  '634': { region: 'Middle East', r: 5, p: 9, i: 0 },
  '512': { region: 'Middle East', r: 4, p: 7, i: 0 },
  '414': { region: 'Middle East', r: 3, p: 5, i: 0 },
  '504': { region: 'North Africa', r: 6, p: 10, i: 0 },
  '788': { region: 'North Africa', r: 4, p: 6, i: 0 },
  '231': { region: 'East Africa', r: 7, p: 11, i: 1 },
  '834': { region: 'East Africa', r: 6, p: 9, i: 0 },
  '800': { region: 'East Africa', r: 5, p: 8, i: 0 },
  '646': { region: 'East Africa', r: 3, p: 4, i: 0 },
  '120': { region: 'Central Africa', r: 4, p: 6, i: 0 },
  '686': { region: 'West Africa', r: 3, p: 5, i: 0 },
  '250': { region: 'Western Europe', r: 12, p: 27, i: 1 },
  '528': { region: 'Western Europe', r: 9, p: 21, i: 1 },
  '756': { region: 'Western Europe', r: 6, p: 15, i: 0 },
  '752': { region: 'Northern Europe', r: 7, p: 16, i: 0 },
  '578': { region: 'Northern Europe', r: 4, p: 9, i: 0 },
  '246': { region: 'Northern Europe', r: 3, p: 7, i: 0 },
  '372': { region: 'Northern Europe', r: 4, p: 8, i: 0 },
  '616': { region: 'Eastern Europe', r: 6, p: 12, i: 0 },
  '620': { region: 'Southern Europe', r: 5, p: 10, i: 0 },
  '300': { region: 'Southern Europe', r: 5, p: 11, i: 0 },
  '032': { region: 'Latin America', r: 7, p: 13, i: 0 },
  '152': { region: 'Latin America', r: 6, p: 11, i: 0 },
  '170': { region: 'Latin America', r: 5, p: 8, i: 0 },
  '554': { region: 'Oceania', r: 5, p: 12, i: 0 },
  '398': { region: 'Central Asia', r: 4, p: 6, i: 0 },
  '860': { region: 'Central Asia', r: 3, p: 4, i: 0 }
};

/* Network arcs drawn on the globe (pairs of country ids with a listed hub city). */
window.RF_LINKS = [['050', '826'], ['050', '392'], ['050', '404'], ['050', '458'], ['050', '682'], ['826', '840'], ['566', '076'], ['826', '566'], ['840', '124'], ['458', '036']];
