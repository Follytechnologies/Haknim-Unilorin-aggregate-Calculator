/**
 * UNILORIN ADMISSION CHECKER — data.js
 * Aggregate = (JAMB÷8) + O'Level(max 20) + (PostUTME/50×30) = 100
 * UNILORIN does not publish departmental cut-offs publicly.
 * Competitive thresholds are JAMB-based eligibility requirements.
 * Tiers: 1=Accessible(180), 2=Moderate(190), 3=Competitive(200+), 4=Very Competitive(220+), 5=Extreme(230+)
 */

const GRADE_POINTS = {
  "A1":4.0,"B2":3.6,"B3":3.2,"C4":2.8,"C5":2.4,"C6":2.0,"D7":0,"E8":0,"F9":0
};

// Tier = min JAMB needed, threshold = competitive aggregate target
const TIERS = {
  1: { label:"Accessible",        color:"#14532d", bg:"#dcfce7", minJamb:180, aggTarget:60 },
  2: { label:"Moderate",          color:"#1e40af", bg:"#dbeafe", minJamb:190, aggTarget:65 },
  3: { label:"Competitive",       color:"#78350f", bg:"#fef3c7", minJamb:200, aggTarget:70 },
  4: { label:"Very Competitive",  color:"#9a3412", bg:"#ffedd5", minJamb:220, aggTarget:75 },
  5: { label:"Extreme",           color:"#7f1d1d", bg:"#fee2e2", minJamb:250, aggTarget:80 },
};

const COURSES = {
  // ===== AGRICULTURE =====
  "Agriculture":                          { faculty:"Agriculture", tier:1, subjects:["English Language","Biology","Chemistry","Mathematics","Agricultural Science"] },
  "Agricultural & Biosystems Engineering":{ faculty:"Agriculture", tier:2, subjects:["English Language","Mathematics","Physics","Chemistry","Agricultural Science"] },
  "Food Engineering":                     { faculty:"Agriculture", tier:2, subjects:["English Language","Mathematics","Physics","Chemistry","Biology"] },
  "Food Science & Nutrition":             { faculty:"Agriculture", tier:2, subjects:["English Language","Biology","Chemistry","Mathematics","Physics"] },
  "Forestry & Wildlife Management":       { faculty:"Agriculture", tier:1, subjects:["English Language","Biology","Chemistry","Mathematics","Any subject"] },

  // ===== ARTS =====
  "Arabic":                               { faculty:"Arts", tier:1, subjects:["English Language","Arabic","Islamic Studies","Any subject","Any subject"] },
  "Christian Religious Studies":          { faculty:"Arts", tier:1, subjects:["English Language","CRS","Any subject","Any subject","Any subject"] },
  "Comparative Religious Studies":        { faculty:"Arts", tier:1, subjects:["English Language","Any subject","Any subject","Any subject","Any subject"] },
  "English":                              { faculty:"Arts", tier:2, subjects:["English Language","Literature in English","Any subject","Any subject","Any subject"] },
  "French":                               { faculty:"Arts", tier:1, subjects:["English Language","French","Any subject","Any subject","Any subject"] },
  "Hausa":                                { faculty:"Arts", tier:1, subjects:["English Language","Hausa","Any subject","Any subject","Any subject"] },
  "History & International Studies":      { faculty:"Arts", tier:2, subjects:["English Language","History","Government","Any subject","Any subject"] },
  "Igbo":                                 { faculty:"Arts", tier:1, subjects:["English Language","Igbo","Any subject","Any subject","Any subject"] },
  "Islamic Studies":                      { faculty:"Arts", tier:1, subjects:["English Language","Islamic Studies","Arabic","Any subject","Any subject"] },
  "Linguistics":                          { faculty:"Arts", tier:1, subjects:["English Language","Any language","Any subject","Any subject","Any subject"] },
  "Performing Arts":                      { faculty:"Arts", tier:3, subjects:["English Language","Literature in English","Any subject","Any subject","Any subject"] },
  "Yoruba":                               { faculty:"Arts", tier:1, subjects:["English Language","Yoruba","Any subject","Any subject","Any subject"] },

  // ===== BASIC MEDICAL SCIENCES =====
  "Anatomy":                              { faculty:"Basic Medical Sciences", tier:3, subjects:["English Language","Mathematics","Chemistry","Biology","Physics"] },
  "Biochemistry":                         { faculty:"Basic Medical Sciences", tier:2, subjects:["English Language","Mathematics","Chemistry","Biology","Physics"] },
  "Physiology":                           { faculty:"Basic Medical Sciences", tier:2, subjects:["English Language","Mathematics","Chemistry","Biology","Physics"] },

  // ===== CLINICAL SCIENCES =====
  "Medicine & Surgery":                   { faculty:"Clinical Sciences", tier:5, subjects:["English Language","Mathematics","Chemistry","Biology","Physics"] },
  "Doctor of Optometry":                  { faculty:"Clinical Sciences", tier:5, subjects:["English Language","Mathematics","Chemistry","Biology","Physics"] },

  // ===== COMMUNICATION =====
  "Mass Communication":                   { faculty:"Communication", tier:3, subjects:["English Language","Literature in English","Any subject","Any subject","Any subject"] },
  "Information & Communication Science":  { faculty:"Communication", tier:2, subjects:["English Language","Mathematics","Physics","Any subject","Any subject"] },

  // ===== EDUCATION =====
  "Adult Education":                      { faculty:"Education", tier:1, subjects:["English Language","Any subject","Any subject","Any subject","Any subject"] },
  "Biology Education":                    { faculty:"Education", tier:1, subjects:["English Language","Biology","Chemistry","Any subject","Any subject"] },
  "Business Education":                   { faculty:"Education", tier:1, subjects:["English Language","Mathematics","Commerce","Any subject","Any subject"] },
  "Chemistry Education":                  { faculty:"Education", tier:1, subjects:["English Language","Chemistry","Mathematics","Any subject","Any subject"] },
  "Computer Science Education":           { faculty:"Education", tier:1, subjects:["English Language","Mathematics","Physics","Any subject","Any subject"] },
  "Counsellor Education":                 { faculty:"Education", tier:1, subjects:["English Language","Any subject","Any subject","Any subject","Any subject"] },
  "Early Childhood Education":            { faculty:"Education", tier:1, subjects:["English Language","Any subject","Any subject","Any subject","Any subject"] },
  "Economics Education":                  { faculty:"Education", tier:1, subjects:["English Language","Mathematics","Economics","Any subject","Any subject"] },
  "Educational Management":              { faculty:"Education", tier:1, subjects:["English Language","Any subject","Any subject","Any subject","Any subject"] },
  "Educational Technology":              { faculty:"Education", tier:1, subjects:["English Language","Mathematics","Physics","Any subject","Any subject"] },
  "English Education":                    { faculty:"Education", tier:1, subjects:["English Language","Literature in English","Any subject","Any subject","Any subject"] },
  "French Education":                     { faculty:"Education", tier:1, subjects:["English Language","French","Any subject","Any subject","Any subject"] },
  "Geography Education":                  { faculty:"Education", tier:1, subjects:["English Language","Geography","Any subject","Any subject","Any subject"] },
  "Health Education":                     { faculty:"Education", tier:1, subjects:["English Language","Biology","Chemistry","Any subject","Any subject"] },
  "History Education":                    { faculty:"Education", tier:1, subjects:["English Language","History","Any subject","Any subject","Any subject"] },
  "Home Economics":                       { faculty:"Education", tier:1, subjects:["English Language","Home Economics","Any subject","Any subject","Any subject"] },
  "Human Kinetics Education":             { faculty:"Education", tier:1, subjects:["English Language","Biology","Any subject","Any subject","Any subject"] },
  "Islamic Studies Education":            { faculty:"Education", tier:1, subjects:["English Language","IRS/Arabic","Any subject","Any subject","Any subject"] },
  "Mathematics Education":               { faculty:"Education", tier:1, subjects:["English Language","Mathematics","Physics","Any subject","Any subject"] },
  "Physics Education":                    { faculty:"Education", tier:1, subjects:["English Language","Physics","Mathematics","Any subject","Any subject"] },
  "Political Science Education":          { faculty:"Education", tier:1, subjects:["English Language","Government","Any subject","Any subject","Any subject"] },
  "Primary Education Studies":            { faculty:"Education", tier:1, subjects:["English Language","Any subject","Any subject","Any subject","Any subject"] },
  "Social Studies Education":             { faculty:"Education", tier:1, subjects:["English Language","Government","Economics","Any subject","Any subject"] },
  "Technology Education":                 { faculty:"Education", tier:1, subjects:["English Language","Mathematics","Physics","Any subject","Any subject"] },
  "Yoruba Education":                     { faculty:"Education", tier:1, subjects:["English Language","Yoruba","Any subject","Any subject","Any subject"] },

  // ===== ENGINEERING =====
  "Biomedical Engineering":              { faculty:"Engineering", tier:2, subjects:["English Language","Mathematics","Physics","Chemistry","Biology"] },
  "Chemical Engineering":                { faculty:"Engineering", tier:2, subjects:["English Language","Mathematics","Physics","Chemistry","Any subject"] },
  "Civil Engineering":                   { faculty:"Engineering", tier:2, subjects:["English Language","Mathematics","Physics","Chemistry","Any subject"] },
  "Computer Engineering":                { faculty:"Engineering", tier:2, subjects:["English Language","Mathematics","Physics","Chemistry","Any subject"] },
  "Electrical & Electronics Engineering":{ faculty:"Engineering", tier:2, subjects:["English Language","Mathematics","Physics","Chemistry","Any subject"] },
  "Mechanical Engineering":              { faculty:"Engineering", tier:2, subjects:["English Language","Mathematics","Physics","Chemistry","Any subject"] },
  "Water Resources & Environmental Eng.":{ faculty:"Engineering", tier:2, subjects:["English Language","Mathematics","Physics","Chemistry","Any subject"] },

  // ===== ENVIRONMENTAL SCIENCES =====
  "Architecture":                        { faculty:"Environmental Sciences", tier:3, subjects:["English Language","Mathematics","Physics","Fine Art","Any subject"] },
  "Estate Management":                   { faculty:"Environmental Sciences", tier:1, subjects:["English Language","Mathematics","Economics","Any subject","Any subject"] },
  "Quantity Surveying":                  { faculty:"Environmental Sciences", tier:2, subjects:["English Language","Mathematics","Physics","Chemistry","Any subject"] },
  "Surveying & Geo-informatics":         { faculty:"Environmental Sciences", tier:1, subjects:["English Language","Mathematics","Physics","Geography","Any subject"] },
  "Urban & Regional Planning":           { faculty:"Environmental Sciences", tier:1, subjects:["English Language","Mathematics","Geography","Any subject","Any subject"] },

  // ===== LAW =====
  "Common Law":                          { faculty:"Law", tier:5, subjects:["English Language","Literature in English","Any subject","Any subject","Any subject"] },
  "Common & Islamic Law":                { faculty:"Law", tier:5, subjects:["English Language","Arabic or IRS","Any subject","Any subject","Any subject"] },

  // ===== LIFE SCIENCES =====
  "Applied Geophysics":                  { faculty:"Life Sciences", tier:1, subjects:["English Language","Mathematics","Physics","Chemistry","Any subject"] },
  "Geology & Mineral Science":           { faculty:"Life Sciences", tier:2, subjects:["English Language","Mathematics","Physics","Chemistry","Geography"] },
  "Industrial Chemistry":                { faculty:"Life Sciences", tier:2, subjects:["English Language","Mathematics","Chemistry","Physics","Any subject"] },
  "Microbiology":                        { faculty:"Life Sciences", tier:2, subjects:["English Language","Mathematics","Biology","Chemistry","Physics"] },
  "Plant Biology":                       { faculty:"Life Sciences", tier:1, subjects:["English Language","Mathematics","Biology","Chemistry","Any subject"] },
  "Statistics":                          { faculty:"Life Sciences", tier:1, subjects:["English Language","Mathematics","Physics","Chemistry","Any subject"] },
  "Telecommunication Science":           { faculty:"Life Sciences", tier:2, subjects:["English Language","Mathematics","Physics","Chemistry","Any subject"] },

  // ===== MANAGEMENT SCIENCES =====
  "Accounting":                          { faculty:"Management Sciences", tier:2, subjects:["English Language","Mathematics","Accounting","Economics","Any subject"] },
  "Business Administration":             { faculty:"Management Sciences", tier:1, subjects:["English Language","Mathematics","Economics","Commerce","Any subject"] },
  "Criminology & Security Studies":      { faculty:"Management Sciences", tier:1, subjects:["English Language","Government","Any subject","Any subject","Any subject"] },
  "Economics":                           { faculty:"Management Sciences", tier:2, subjects:["English Language","Mathematics","Economics","Any subject","Any subject"] },
  "Finance":                             { faculty:"Management Sciences", tier:1, subjects:["English Language","Mathematics","Economics","Commerce","Any subject"] },
  "Industrial Relations & Personnel Mgt":{ faculty:"Management Sciences", tier:1, subjects:["English Language","Mathematics","Economics","Any subject","Any subject"] },
  "Library & Information Science":       { faculty:"Management Sciences", tier:1, subjects:["English Language","Any subject","Any subject","Any subject","Any subject"] },
  "Marketing":                           { faculty:"Management Sciences", tier:1, subjects:["English Language","Mathematics","Economics","Any subject","Any subject"] },

  // ===== PHARMACY =====
  "Pharmacy":                            { faculty:"Pharmacy", tier:5, subjects:["English Language","Mathematics","Chemistry","Biology","Physics"] },

  // ===== ALLIED HEALTH SCIENCES =====
  "Medical Laboratory Science":          { faculty:"Allied Health Sciences", tier:4, subjects:["English Language","Mathematics","Chemistry","Biology","Physics"] },
  "Nursing Science":                     { faculty:"Allied Health Sciences", tier:5, subjects:["English Language","Mathematics","Chemistry","Biology","Physics"] },
  "Physiotherapy":                       { faculty:"Allied Health Sciences", tier:4, subjects:["English Language","Mathematics","Chemistry","Biology","Physics"] },

  // ===== SCIENCE =====
  "Chemistry":                           { faculty:"Science", tier:1, subjects:["English Language","Mathematics","Chemistry","Physics","Any subject"] },
  "Computer Science":                    { faculty:"Science", tier:3, subjects:["English Language","Mathematics","Physics","Chemistry","Any subject"] },
  "Mathematics":                         { faculty:"Science", tier:1, subjects:["English Language","Mathematics","Physics","Chemistry","Any subject"] },
  "Physics":                             { faculty:"Science", tier:1, subjects:["English Language","Mathematics","Physics","Chemistry","Any subject"] },

  // ===== SOCIAL SCIENCES =====
  "Geography & Environmental Management":{ faculty:"Social Sciences", tier:1, subjects:["English Language","Geography","Mathematics","Any subject","Any subject"] },
  "Political Science":                   { faculty:"Social Sciences", tier:2, subjects:["English Language","Government","Any subject","Any subject","Any subject"] },
  "Psychology":                          { faculty:"Social Sciences", tier:1, subjects:["English Language","Biology","Mathematics","Any subject","Any subject"] },
  "Public Administration":               { faculty:"Social Sciences", tier:1, subjects:["English Language","Government","Economics","Any subject","Any subject"] },
  "Social Work":                         { faculty:"Social Sciences", tier:1, subjects:["English Language","Any subject","Any subject","Any subject","Any subject"] },
  "Sociology":                           { faculty:"Social Sciences", tier:1, subjects:["English Language","Any subject","Any subject","Any subject","Any subject"] },

  // ===== VETERINARY MEDICINE =====
  "Veterinary Medicine (DVM)":           { faculty:"Veterinary Medicine", tier:1, subjects:["English Language","Mathematics","Chemistry","Biology","Physics"] },
};

const CATEGORY_LABELS = { merit:"Merit", catchment:"Catchment", elds:"ELDS" };
const CATCHMENT_STATES = ["Benue","Ekiti","Kogi","Kwara","Nasarawa","Sokoto","Niger","Plateau","Zamfara"];
