# Company Finder Website

_Source: ChatGPT_  
_Link: <https://chatgpt.com/c/6b2b9373-e648-83ec-8aaf-c31eea8a08e6>_  
_Model: gpt-6-t-mini_  
_Created: 2026-12-23T09:25:08.711Z_  
_Updated: 2026-12-25T07:23:53.366Z_  

## Human

_Dec 23, 2026, 2:55 PM_

i want to make a responsive website which works on laptop as well as in a phone,  in which i can:&#x20;

1. Find any by its name, old name or company number, even with a spelling mistake  
2. Show enough to tell two similar companies apart  
3. Filter by state and status  
4. Make it clear when nothing matches, and what to try next

i have the list of all companies in .csv (i have attached the list of companies),   i want you to give html , css and javascript code for this in seperate files , i want the website in a modern look with clearly visible fonts and all, the website should have a user-friendly interface and be easy to navigate, the website should allow users to easily search for and find a company.

i want to test this website in vs code, so also tell if any dependency i have to install

**File: `companies(1).csv`**

company_number,name,old_name,state,incorporated,status,paid_up_capital_inr
U63241UP2023PTC100000,Chandika Textiles Private Limited,,Uttar Pradesh,2023-07-22,Strike Off,14200000
U26441RJ1988PLC100137,Bluepeak Infra India Limited,,Rajasthan,1988-03-18,Active,1500000
U63583TN2003PTC100274,Kaveriya Trading India Private Limited,,Tamil Nadu,2003-11-25,Strike Off,10200000
U91543WB1991PTC100411,Quillon Agro India Private Limited,Everline Foods Pvt Ltd,West Bengal,1991-10-04,Active,47400000
U77625KA1992PTC100548,Parvatiya Trading Private Limited,,Karnataka,1992-08-08,Active,46700000
U16488TG1997PTC100685,Manthan Logistics Private Limited,Harbourly Electricals Private Limited,Telangana,1997-10-23,Active,42900000
U17981RJ2009PTC100822,Sahyadriya Healthcare Private Limited,,Rajasthan,2009-04-28,Amalgamated,34000000
U20696TG2013PTC100959,Sahyadriya Logistics India Private Limited,,Telangana,2013-04-03,Strike Off,41500000
U15116WB1993PTC101096,Bluepeak Trading Private Limited,,West Bengal,1993-10-15,Amalgamated,8300000
U61825MH1991PTC101233,Bluepeak Chemicals Private Limited,,Maharashtra,1991-09-28,Active,38800000
U34950MH2019PTC101370,Kaveriya Trading Private Limited,,Maharashtra,2019-05-11,Strike Off,8500000
U33447KL1989PTC101507,Bluepeak Software India Private Limited,,Kerala,1989-04-20,Active,44600000
U43191KA2020PTC101644,Zephyrus Logistics Private Limited,,Karnataka,2020-02-09,Strike Off,14600000
U39395MH1999PTC101781,Chandika Textiles India Private Limited,,Maharashtra,1999-12-16,Active,10700000
U87474KA2021PLC101918,Manthan Steels India Limited,,Karnataka,2021-12-24,Under Liquidation,33700000
U80156RJ2000PTC102055,Yashodeep Agro Private Limited,,Rajasthan,2000-10-02,Active,4900000
U55876TG1990PTC102192,Kaveriya Chemicals Private Limited,,Telangana,1990-05-19,Amalgamated,12500000
U95885KL2008PTC102329,Yashodeep Chemicals Private Limited,,Kerala,2008-12-21,Amalgamated,42300000
U85618WB2013PLC102466,Nilgirica Foods Limited,,West Bengal,2013-08-01,Amalgamated,35700000
U53217MH1991PTC102603,Harbourly Agro India Private Limited,,Maharashtra,1991-02-26,Active,11400000
U86586MH2014PLC102740,Vasundhra Packaging Limited,Udayan Healthcare Limited,Maharashtra,2014-05-09,Under Liquidation,19400000
U98362GJ2011PTC102877,Zephyrus Electricals Private Limited,,Gujarat,2011-11-11,Active,47000000
U53131KA2023PTC103014,Falconry Healthcare India Private Limited,,Karnataka,2023-02-20,Active,29300000
U34882MH2008PTC103151,Harbourly Software India Private Limited,,Maharashtra,2008-01-09,Active,33500000
U29657RJ2015PTC103288,Everline Electricals India Private Limited,,Rajasthan,2015-10-24,Under Liquidation,44200000
U21546KA2008PLC103425,Westbrooke Steels Limited,,Karnataka,2008-10-10,Amalgamated,1700000
U75355DL2019PLC103562,Girnar Infra (India) Limited,,Delhi,2019-04-01,Active,34200000
U99973WB1988PLC103699,Rangoliya Trading Limited,Udayan Electricals Limited,West Bengal,1988-10-25,Under Liquidation,19600000
U45965TN1987PTC103836,Rangoliya Healthcare Private Limited,,Tamil Nadu,1987-02-27,Active,45600000
U64631GJ2023PTC103973,Rangoliya Steels India Private Limited,,Gujarat,2023-03-07,Amalgamated,22800000
U41667KA1994PTC104110,Manthan Logistics Private Limited,,Karnataka,1994-04-25,Active,600000
U78103KL2005PLC104247,Tarangini Chemicals Limited,,Kerala,2005-07-06,Active,41800000
U42279DL2015PLC104384,Udayan Healthcare Limited,,Delhi,2015-01-12,Active,27200000
U64183RJ1994PLC104521,Udayan Infra Limited,,Rajasthan,1994-04-05,Active,7800000
U62755UP2012PTC104658,Kaveriya Foods Private Limited,,Uttar Pradesh,2012-09-16,Active,15000000
U77214RJ2016PTC104795,Sahyadriya Foods Private Limited,,Rajasthan,2016-11-23,Active,11200000
U43490MH1995PTC104932,Falconry Software Private Limited,,Maharashtra,1995-07-21,Active,14600000
U37014TN1989PTC105069,Vasundhra Steels India Private Limited,,Tamil Nadu,1989-04-06,Active,37800000
U33655GJ1999PTC105206,Lotusfield Textiles India Private Limited,,Gujarat,1999-06-18,Active,39700000
U16099UP1985PTC105343,Sahyadriya Trading Private Limited,,Uttar Pradesh,1985-11-24,Active,17800000
U19841WB2015PTC105480,Devgiri Packaging India Private Limited,,West Bengal,2015-07-27,Active,38200000
U53599GJ2003PTC105617,Devgiri Chemicals Private Limited,,Gujarat,2003-04-02,Amalgamated,3500000
U24696KA2011PTC105754,Zephyrus Healthcare India Private Limited,,Karnataka,2011-06-24,Amalgamated,19600000
U41292RJ1989PTC105891,Lotusfield Chemicals Private Limited,,Rajasthan,1989-12-27,Active,48100000
U13715WB2013PLC106028,Nilgirica Textiles Limited,,West Bengal,2013-08-21,Under Liquidation,12000000
U93910KA2020PTC106165,Kaveriya Foods Private Limited,,Karnataka,2020-09-28,Active,7600000
U89691DL2001PTC106302,Indrayani Packaging (India) Private Limited,,Delhi,2001-11-06,Active,45500000
U35223KL2024PLC106439,Orchidale Electricals India Limited,,Kerala,2024-02-21,Amalgamated,18400000
U86288KA2010PTC106576,Rangoliya Textiles India Private Limited,,Karnataka,2010-02-13,Strike Off,4100000
U94768MH1999PTC106713,Orchidale Trading (India) Private Limited,,Maharashtra,1999-10-08,Strike Off,21800000
U74772KA2005PTC106850,Vasundhra Agro Private Limited,,Karnataka,2005-12-16,Active,18100000
U32382KA2017PLC106987,Vasundhra Agro India Limited,,Karnataka,2017-01-26,Active,33000000
U80811WB2021PLC107124,Indrayani Steels Limited,,West Bengal,2021-06-25,Active,15800000
U84444MH1986PTC107261,Udayan Textiles Private Limited,,Maharashtra,1986-07-27,Strike Off,41400000
U76948MH1992PTC107398,Indrayani Healthcare Private Limited,,Maharashtra,1992-03-08,Active,34200000
U45844DL2005PTC107535,Quillon Textiles India Private Limited,,Delhi,2005-04-21,Under Liquidation,18200000
U49858GJ1988PTC107672,Rangoliya Trading India Private Limited,,Gujarat,1988-05-02,Strike Off,31500000
U72573WB2013PTC107809,Bluepeak Textiles India Private Limited,,West Bengal,2013-03-19,Active,40000000
U42326GJ1987PTC107946,Parvatiya Trading Private Limited,,Gujarat,1987-11-17,Active,42600000
U10977TN1991PTC108083,Manthan Trading Private Limited,,Tamil Nadu,1991-10-25,Active,26000000
U38445UP2012PTC108220,Harbourly Steels India Private Limited,,Uttar Pradesh,2012-10-24,Amalgamated,15800000
U50097TN2012PTC108357,Bluepeak Software Private Limited,,Tamil Nadu,2012-05-17,Amalgamated,16300000
U78052DL2020PTC108494,Bluepeak Electricals Private Limited,,Delhi,2020-03-23,Active,18400000
U62464DL2024PLC108631,Nilgirica Agro India Limited,,Delhi,2024-10-16,Strike Off,23200000
U57420DL2017PLC108768,Nilgirica Healthcare India Limited,,Delhi,2017-08-19,Active,23500000
U84305KL1999PLC108905,Aarohan Packaging India Limited,,Kerala,1999-08-08,Active,18500000
U85803TG1991PTC109042,Nilgirica Packaging Private Limited,,Telangana,1991-05-18,Strike Off,39200000
U68991MH2022PTC109179,Tarangini Infra Private Limited,,Maharashtra,2022-02-22,Active,4700000
U49984TG2022PTC109316,Vasundhra Chemicals Private Limited,,Telangana,2022-04-24,Active,24200000
U83705RJ2001PTC109453,Zephyrus Infra India Private Limited,,Rajasthan,2001-03-01,Amalgamated,15400000
U76544GJ1992PTC109590,Tarangini Agro India Private Limited,,Gujarat,1992-06-16,Active,47900000
U68945UP1997PTC109727,Devgiri Agro Private Limited,,Uttar Pradesh,1997-02-19,Active,12900000
U93631MH2005PTC109864,Devgiri Textiles Private Limited,,Maharashtra,2005-01-17,Active,15100000
U56357KL2023PTC110001,Udayan Electricals India Private Limited,,Kerala,2023-03-26,Active,33000000
U45539WB2009PTC110138,Manthan Trading Private Limited,,West Bengal,2009-09-05,Strike Off,44400000
U63757MH1997PTC110275,Zephyrus Chemicals Private Limited,,Maharashtra,1997-04-22,Active,27200000
U52577TN2024PLC110412,Kaveriya Electricals Limited,,Tamil Nadu,2024-12-17,Active,48200000
U91852TN2008PTC110549,Sahyadriya Trading India Private Limited,,Tamil Nadu,2008-09-26,Active,16200000
U25393KL2019PTC110686,Indrayani Chemicals India Private Limited,,Kerala,2019-08-28,Active,49000000
U41446RJ1996PTC110823,Bluepeak Electricals Private Limited,,Rajasthan,1996-11-06,Amalgamated,32900000
U82246UP1986PTC110960,Chandika Infra Private Limited,Vasundhra Trading Private Limited,Uttar Pradesh,1986-11-10,Amalgamated,35400000
U33639UP1993PTC111097,Aarohan Steels Private Limited,Parvatiya Logistics Pvt Ltd,Uttar Pradesh,1993-11-02,Active,31800000
U29020RJ1998PTC111234,Sahyadriya Healthcare Private Limited,,Rajasthan,1998-09-09,Under Liquidation,45900000
U67470KL2012PTC111371,Girnar Infra Private Limited,,Kerala,2012-06-22,Active,29800000
U99971RJ1991PLC111508,Udayan Packaging Limited,,Rajasthan,1991-08-16,Under Liquidation,47600000
U72092WB2015PTC111645,Parvatiya Agro Private Limited,,West Bengal,2015-07-04,Amalgamated,29600000
U57887TG1997PTC111782,Udayan Textiles India Private Limited,,Telangana,1997-03-01,Active,36500000
U71593WB2006PTC111919,Harbourly Foods Private Limited,,West Bengal,2006-12-07,Active,1800000
U45582DL2000PTC112056,Orchidale Textiles Private Limited,,Delhi,2000-12-23,Strike Off,24900000
U18201KL2015PLC112193,Quillon Trading Limited,,Kerala,2015-10-06,Active,7800000
U79530TN2001PTC112330,Chandika Agro Private Limited,Parvatiya Agro Pvt Ltd,Tamil Nadu,2001-01-01,Active,17700000
U70611TG2018PTC112467,Jaldhara Logistics Private Limited,,Telangana,2018-04-19,Active,38100000
U97677WB2009PTC112604,Quillon Healthcare Private Limited,,West Bengal,2009-10-22,Active,20600000
U48857TN2005PTC112741,Vasundhra Chemicals Private Limited,,Tamil Nadu,2005-09-16,Active,45100000
U43645GJ2005PLC112878,Yashodeep Agro India Limited,,Gujarat,2005-10-10,Active,31200000
U73449RJ2021PTC113015,Chandika Electricals Private Limited,,Rajasthan,2021-11-18,Amalgamated,27600000
U74676WB2022PTC113152,Aarohan Chemicals India Private Limited,,West Bengal,2022-11-05,Active,1400000
U14745KA2000PTC113289,Vasundhra Electricals India Private Limited,,Karnataka,2000-09-12,Amalgamated,43600000
U21321UP1986PTC113426,Lotusfield Trading Private Limited,,Uttar Pradesh,1986-04-24,Active,22700000
U63084KA1992PTC113563,Devgiri Textiles Private Limited,,Karnataka,1992-04-24,Active,28800000
U10581WB2014PLC113700,Westbrooke Trading Limited,,West Bengal,2014-12-21,Active,39100000
U44247WB2021PTC113837,Lotusfield Trading Private Limited,,West Bengal,2021-06-20,Active,28300000
U67404TN1997PTC113974,Manthan Infra Private Limited,,Tamil Nadu,1997-11-15,Active,19700000
U45760DL1987PTC114111,Yashodeep Packaging Private Limited,,Delhi,1987-05-11,Active,16600000
U42967DL2009PTC114248,Kaveriya Infra India Private Limited,,Delhi,2009-10-13,Active,31700000
U42723KL2017PTC114385,Westbrooke Foods Private Limited,Vasundhra Healthcare Private Limited,Kerala,2017-03-23,Active,16500000
U79184TG2002PLC114522,Parvatiya Healthcare Limited,,Telangana,2002-07-26,Under Liquidation,46000000
U35672MH2006PTC114659,Harbourly Electricals India Private Limited,,Maharashtra,2006-08-01,Active,16200000
U23118KA1990PLC114796,Harbourly Trading Limited,,Karnataka,1990-03-17,Active,8200000
U42594TN2009PTC114933,Everline Healthcare Private Limited,Manthan Steels Pvt Ltd,Tamil Nadu,2009-03-25,Amalgamated,48100000
U51154UP1988PLC115070,Orchidale Chemicals Limited,,Uttar Pradesh,1988-08-23,Active,12500000
U95186RJ1992PTC115207,Tarangini Foods Private Limited,Lotusfield Healthcare Pvt Ltd,Rajasthan,1992-11-03,Active,7300000
U47588MH2011PTC115344,Westbrooke Electricals India Private Limited,,Maharashtra,2011-12-02,Active,39700000
U98412WB1992PTC115481,Parvatiya Steels Private Limited,,West Bengal,1992-04-23,Active,33100000
U38706TN2009PLC115618,Zephyrus Electricals Limited,,Tamil Nadu,2009-01-01,Strike Off,10300000
U36166RJ1988PTC115755,Jaldhara Infra (India) Private Limited,,Rajasthan,1988-11-11,Under Liquidation,2500000
U97647KA2016PTC115892,Quillon Healthcare Private Limited,,Karnataka,2016-05-07,Strike Off,1100000
U42433UP1990PTC116029,Orchidale Foods Private Limited,Devgiri Software Pvt Ltd,Uttar Pradesh,1990-05-09,Under Liquidation,8400000
U97378DL2011PLC116166,Parvatiya Infra Limited,,Delhi,2011-07-10,Active,16000000
U52469TN2007PTC116303,Devgiri Chemicals Private Limited,Udayan Chemicals Pvt Ltd,Tamil Nadu,2007-07-28,Active,24000000
U37930UP2024PTC116440,Orchidale Software Private Limited,,Uttar Pradesh,2024-11-20,Active,10600000
U69598RJ2010PLC116577,Parvatiya Infra Limited,Lotusfield Packaging Limited,Rajasthan,2010-09-13,Active,19000000
U11129GJ2002PTC116714,Orchidale Textiles Private Limited,,Gujarat,2002-12-19,Active,29300000
U47294WB2019PTC116851,Vasundhra Foods India Private Limited,,West Bengal,2019-02-25,Under Liquidation,38900000
U99924WB1995PTC116988,Devgiri Infra Private Limited,Rangoliya Chemicals Pvt Ltd,West Bengal,1995-06-04,Active,37500000
U50278KA2022PLC117125,Girnar Chemicals Limited,,Karnataka,2022-03-01,Active,28000000
U29988TG1989PTC117262,Girnar Healthcare Private Limited,Tarangini Healthcare Pvt Ltd,Telangana,1989-05-06,Active,43700000
U14443RJ2010PLC117399,Falconry Chemicals Limited,,Rajasthan,2010-07-10,Active,15500000
U69439KL2013PTC117536,Vasundhra Healthcare Private Limited,,Kerala,2013-07-28,Under Liquidation,20200000
U98838TN2007PTC117673,Manthan Agro Private Limited,,Tamil Nadu,2007-02-06,Amalgamated,14400000
U85502WB1985PTC117810,Parvatiya Textiles Private Limited,,West Bengal,1985-07-04,Active,12200000
U94447TG1988PTC117947,Everline Infra (India) Private Limited,,Telangana,1988-02-10,Active,46800000
U70670WB2013PTC118084,Quillon Textiles Private Limited,,West Bengal,2013-08-02,Active,38700000
U62601MH2000PLC118221,Devgiri Textiles India Limited,,Maharashtra,2000-04-26,Active,26800000
U91605KA2002PTC118358,Devgiri Logistics India Private Limited,,Karnataka,2002-10-20,Active,4400000
U38150KA2014PTC118495,Harbourly Steels Private Limited,,Karnataka,2014-12-10,Amalgamated,24800000
U37990DL2004PTC118632,Lotusfield Textiles Private Limited,,Delhi,2004-11-15,Amalgamated,33600000
U47141KL1986PTC118769,Zephyrus Trading Private Limited,,Kerala,1986-09-20,Strike Off,44200000
U48159TN2008PTC118906,Westbrooke Steels Private Limited,,Tamil Nadu,2008-05-25,Under Liquidation,41100000
U26690KA2015PTC119043,Manthan Software India Private Limited,,Karnataka,2015-06-21,Active,26300000
U71546RJ2001PTC119180,Harbourly Steels Private Limited,,Rajasthan,2001-03-08,Amalgamated,7800000
U49748UP2014PTC119317,Girnar Steels India Private Limited,Vasundhra Textiles Private Limited,Uttar Pradesh,2014-08-19,Strike Off,40100000
U92234UP1995PLC119454,Harbourly Healthcare India Limited,,Uttar Pradesh,1995-07-26,Active,28000000
U48518UP2016PTC119591,Manthan Foods India Private Limited,,Uttar Pradesh,2016-01-22,Active,700000
U36884MH2011PTC119728,Nilgirica Agro Private Limited,,Maharashtra,2011-03-10,Under Liquidation,39000000
U55338UP1985PTC119865,Udayan Electricals Private Limited,,Uttar Pradesh,1985-03-01,Active,27600000
U86183KA1989PTC120002,Falconry Healthcare India Private Limited,,Karnataka,1989-12-20,Active,8000000
U63994GJ2001PTC120139,Tarangini Chemicals (India) Private Limited,,Gujarat,2001-07-15,Active,31200000
U41329DL1998PTC120276,Tarangini Electricals Private Limited,,Delhi,1998-09-05,Active,29300000
U98966KA1996PLC120413,Yashodeep Chemicals Limited,Parvatiya Healthcare Limited,Karnataka,1996-02-01,Strike Off,35000000
U51131TN2014PTC120550,Devgiri Infra India Private Limited,,Tamil Nadu,2014-05-09,Under Liquidation,37800000
U34244WB2018PTC120687,Zephyrus Packaging India Private Limited,,West Bengal,2018-10-07,Active,26800000
U33420WB1989PTC120824,Westbrooke Textiles Private Limited,,West Bengal,1989-12-26,Active,6200000
U73577KL2009PTC120961,Tarangini Chemicals (India) Private Limited,,Kerala,2009-04-28,Active,19800000
U42261UP1988PTC121098,Everline Logistics Private Limited,,Uttar Pradesh,1988-09-18,Strike Off,9300000
U42415TG2017PTC121235,Westbrooke Packaging Private Limited,,Telangana,2017-05-03,Strike Off,28600000
U69098MH2014PTC121372,Rangoliya Chemicals Private Limited,,Maharashtra,2014-10-01,Active,19700000
U22407TN1988PTC121509,Devgiri Logistics Private Limited,,Tamil Nadu,1988-09-04,Strike Off,34900000
U15596KL1997PTC121646,Orchidale Infra Private Limited,,Kerala,1997-06-08,Active,20300000
U53661WB1995PLC121783,Harbourly Electricals India Limited,,West Bengal,1995-11-01,Active,3900000
U42897KA2013PTC121920,Falconry Logistics Private Limited,,Karnataka,2013-08-28,Active,24200000
U70324KL1998PTC122057,Manthan Infra Private Limited,Quillon Trading Pvt Ltd,Kerala,1998-12-12,Active,27200000
U86838GJ2023PLC122194,Kaveriya Foods Limited,,Gujarat,2023-11-07,Under Liquidation,14600000
U97758MH2006PTC122331,Devgiri Chemicals Private Limited,,Maharashtra,2006-09-27,Amalgamated,34400000
U89543RJ2020PTC122468,Nilgirica Electricals Private Limited,Nilgirica Foods Private Limited,Rajasthan,2020-08-13,Active,42900000
U58154GJ2000PTC122605,Lotusfield Electricals Private Limited,,Gujarat,2000-09-27,Under Liquidation,6900000
U37376DL1997PTC122742,Parvatiya Healthcare Private Limited,,Delhi,1997-11-28,Under Liquidation,17200000
U82332DL2012PLC122879,Yashodeep Infra India Limited,,Delhi,2012-01-23,Active,1600000
U51297DL1992PTC123016,Manthan Software India Private Limited,,Delhi,1992-05-17,Active,38600000
U58233WB1995PTC123153,Yashodeep Agro India Private Limited,Rangoliya Packaging Private Limited,West Bengal,1995-08-23,Strike Off,23900000
U79644KL2024PLC123290,Tarangini Foods Limited,,Kerala,2024-11-15,Strike Off,48700000
U63509RJ2008PTC123427,Aarohan Infra India Private Limited,,Rajasthan,2008-06-17,Strike Off,30000000
U66670GJ2020PTC123564,Jaldhara Infra India Private Limited,,Gujarat,2020-06-02,Strike Off,3400000
U37212GJ2018PTC123701,Vasundhra Infra (India) Private Limited,,Gujarat,2018-06-27,Strike Off,15900000
U61216RJ2020PTC123838,Udayan Packaging Private Limited,,Rajasthan,2020-10-27,Active,6800000
U33306WB1994PTC123975,Jaldhara Foods India Private Limited,,West Bengal,1994-06-07,Amalgamated,26300000
U26090DL2003PTC124112,Aarohan Foods Private Limited,,Delhi,2003-08-10,Under Liquidation,5000000
U33442TG2006PLC124249,Falconry Steels Limited,,Telangana,2006-05-24,Strike Off,36500000
U94287MH2006PTC124386,Orchidale Agro Private Limited,,Maharashtra,2006-12-07,Under Liquidation,2700000
U29338KA2014PTC124523,Zephyrus Healthcare India Private Limited,,Karnataka,2014-09-15,Active,36000000
U62177TG1996PTC124660,Aarohan Agro Private Limited,,Telangana,1996-08-06,Amalgamated,9400000
U38073MH1994PTC124797,Lotusfield Software Private Limited,,Maharashtra,1994-09-20,Active,3000000
U32504WB1995PTC124934,Parvatiya Infra Private Limited,,West Bengal,1995-08-24,Strike Off,38700000
U84883GJ2013PLC125071,Aarohan Agro Limited,,Gujarat,2013-06-10,Strike Off,21400000
U10324KL2021PTC125208,Vasundhra Software Private Limited,,Kerala,2021-10-14,Amalgamated,6000000
U95995MH2011PTC125345,Lotusfield Textiles India Private Limited,,Maharashtra,2011-02-11,Under Liquidation,49200000
U57268TN2013PTC125482,Nilgirica Infra Private Limited,,Tamil Nadu,2013-02-18,Active,30000000
U87127GJ2011PTC125619,Indrayani Trading Private Limited,,Gujarat,2011-03-25,Under Liquidation,25400000
U36240MH2012PTC125756,Manthan Logistics Private Limited,,Maharashtra,2012-01-07,Amalgamated,12900000
U48034WB2011PTC125893,Harbourly Chemicals India Private Limited,,West Bengal,2011-10-10,Active,29400000
U18346GJ2013PTC126030,Nilgirica Agro India Private Limited,Jaldhara Healthcare Private Limited,Gujarat,2013-03-07,Amalgamated,34600000
U66016DL1992PTC126167,Tarangini Textiles Private Limited,,Delhi,1992-09-01,Active,19800000
U84112MH2011PTC126304,Everline Software India Private Limited,,Maharashtra,2011-11-04,Active,12600000
U26831RJ2022PTC126441,Bluepeak Software India Private Limited,,Rajasthan,2022-04-19,Strike Off,3400000
U90022DL2017PTC126578,Lotusfield Healthcare Private Limited,,Delhi,2017-12-07,Strike Off,39200000
U20269DL1985PTC126715,Yashodeep Agro Private Limited,,Delhi,1985-12-15,Active,46700000
U26088TG2021PTC126852,Bluepeak Healthcare Private Limited,Everline Steels Private Limited,Telangana,2021-01-07,Active,15800000
U80135RJ2020PTC126989,Sahyadriya Trading Private Limited,,Rajasthan,2020-09-17,Amalgamated,17800000
U23730KA2011PTC127126,Devgiri Healthcare India Private Limited,,Karnataka,2011-02-04,Strike Off,13900000
U99784MH2000PTC127263,Yashodeep Chemicals India Private Limited,,Maharashtra,2000-01-25,Under Liquidation,33600000
U62781DL1993PTC127400,Rangoliya Logistics Private Limited,,Delhi,1993-10-02,Active,37400000
U88242GJ1997PTC127537,Yashodeep Packaging Private Limited,,Gujarat,1997-10-19,Active,22800000
U50539TG2009PTC127674,Rangoliya Healthcare India Private Limited,,Telangana,2009-04-20,Under Liquidation,4500000
U96072WB1993PTC127811,Westbrooke Infra Private Limited,,West Bengal,1993-05-13,Active,45000000
U24017WB2005PTC127948,Jaldhara Trading Private Limited,Indrayani Healthcare Private Limited,West Bengal,2005-06-16,Active,33700000
U24501GJ2001PTC128085,Parvatiya Foods India Private Limited,,Gujarat,2001-11-26,Active,40500000
U49277UP1986PTC128222,Sahyadriya Infra India Private Limited,,Uttar Pradesh,1986-07-23,Active,19700000
U90388TN1995PTC128359,Indrayani Agro Private Limited,,Tamil Nadu,1995-07-19,Active,38600000
U97771WB2000PTC128496,Bluepeak Trading Private Limited,,West Bengal,2000-01-10,Under Liquidation,12200000
U15982MH2003PTC128633,Devgiri Trading Private Limited,,Maharashtra,2003-04-15,Under Liquidation,21200000
U23979UP2017PTC128770,Indrayani Healthcare India Private Limited,,Uttar Pradesh,2017-03-11,Amalgamated,27200000
U69587KA1997PTC128907,Girnar Chemicals India Private Limited,,Karnataka,1997-12-15,Active,37700000
U97471DL1989PTC129044,Kaveriya Packaging India Private Limited,,Delhi,1989-02-20,Under Liquidation,26200000
U93599UP2012PTC129181,Orchidale Electricals Private Limited,,Uttar Pradesh,2012-04-19,Strike Off,19500000
U19826UP2022PTC129318,Aarohan Logistics Private Limited,Westbrooke Healthcare Private Limited,Uttar Pradesh,2022-07-18,Amalgamated,200000
U17727GJ1991PTC129455,Indrayani Textiles Private Limited,,Gujarat,1991-04-12,Active,7400000
U50182KA1985PTC129592,Kaveriya Trading Private Limited,,Karnataka,1985-04-04,Strike Off,14300000
U73435TN2002PTC129729,Bluepeak Foods Private Limited,,Tamil Nadu,2002-03-11,Active,27400000
U60537GJ1991PTC129866,Sahyadriya Packaging India Private Limited,,Gujarat,1991-01-04,Strike Off,37500000
U35784DL2016PTC130003,Quillon Agro Private Limited,,Delhi,2016-06-15,Under Liquidation,20600000
U94503KA2024PTC130140,Zephyrus Healthcare Private Limited,,Karnataka,2024-12-16,Active,41000000
U56060KL2000PTC130277,Manthan Textiles India Private Limited,,Kerala,2000-01-02,Amalgamated,21100000
U32060KA1993PTC130414,Parvatiya Trading Private Limited,,Karnataka,1993-05-17,Strike Off,4000000
U11134TN2000PTC130551,Westbrooke Textiles Private Limited,Quillon Packaging Pvt Ltd,Tamil Nadu,2000-05-18,Active,21100000
U26723RJ1993PLC130688,Indrayani Chemicals India Limited,,Rajasthan,1993-03-06,Amalgamated,29800000
U29132KA2018PTC130825,Vasundhra Electricals India Private Limited,,Karnataka,2018-02-28,Active,48600000
U13967KL2020PTC130962,Indrayani Electricals India Private Limited,,Kerala,2020-11-17,Active,13100000
U71977RJ1991PTC131099,Indrayani Trading Private Limited,,Rajasthan,1991-03-12,Under Liquidation,15300000
U42179MH2013PTC131236,Sahyadriya Steels Private Limited,,Maharashtra,2013-06-08,Strike Off,43800000
U59778KL1992PTC131373,Udayan Chemicals Private Limited,,Kerala,1992-05-24,Amalgamated,49900000
U59293TG2008PTC131510,Quillon Steels India Private Limited,,Telangana,2008-09-07,Active,29300000
U92931MH1996PTC131647,Vasundhra Packaging Private Limited,,Maharashtra,1996-02-17,Active,18900000
U87799RJ2020PLC131784,Girnar Steels Limited,,Rajasthan,2020-12-11,Strike Off,4900000
U27176KA1989PTC131921,Girnar Textiles India Private Limited,,Karnataka,1989-08-20,Active,39300000
U68183UP1994PTC132058,Jaldhara Healthcare Private Limited,Indrayani Trading Pvt Ltd,Uttar Pradesh,1994-07-07,Active,35600000
U16838UP1988PTC132195,Quillon Infra Private Limited,,Uttar Pradesh,1988-12-17,Amalgamated,8300000
U15437KA2015PLC132332,Everline Steels Limited,,Karnataka,2015-03-21,Under Liquidation,2900000
U70026RJ2018PTC132469,Manthan Trading India Private Limited,,Rajasthan,2018-03-18,Active,28900000
U30342KA2021PTC132606,Harbourly Chemicals India Private Limited,Jaldhara Software Private Limited,Karnataka,2021-04-08,Active,32400000
U21607TG1997PTC132743,Parvatiya Packaging Private Limited,,Telangana,1997-10-23,Under Liquidation,47700000
U14877WB2011PTC132880,Everline Electricals India Private Limited,,West Bengal,2011-02-05,Amalgamated,27500000
U11172GJ2007PLC133017,Jaldhara Packaging India Limited,,Gujarat,2007-01-27,Active,3100000
U93600GJ1999PTC133154,Devgiri Textiles Private Limited,,Gujarat,1999-04-25,Amalgamated,25500000
U24354DL2019PTC133291,Vasundhra Chemicals Private Limited,,Delhi,2019-01-15,Active,41000000
U15661DL1994PTC133428,Orchidale Infra Private Limited,,Delhi,1994-06-17,Strike Off,5300000
U27749GJ2000PTC133565,Aarohan Software Private Limited,Udayan Agro Private Limited,Gujarat,2000-11-13,Strike Off,10900000
U48354KA2018PTC133702,Lotusfield Packaging Private Limited,,Karnataka,2018-04-01,Active,6200000
U51717DL2009PTC133839,Jaldhara Agro India Private Limited,,Delhi,2009-05-10,Active,29400000
U86918MH2013PTC133976,Jaldhara Agro Private Limited,,Maharashtra,2013-05-11,Under Liquidation,27500000
U17533GJ2012PLC134113,Yashodeep Packaging Limited,,Gujarat,2012-09-25,Active,12800000
U94425RJ1996PTC134250,Jaldhara Infra Private Limited,,Rajasthan,1996-02-07,Under Liquidation,24700000
U27588WB2018PTC134387,Kaveriya Chemicals Private Limited,,West Bengal,2018-09-04,Active,8900000
U25695RJ1996PTC134524,Manthan Healthcare Private Limited,,Rajasthan,1996-12-19,Active,7400000
U32248DL2004PLC134661,Devgiri Trading Limited,,Delhi,2004-06-24,Active,24100000
U38652MH2013PTC134798,Parvatiya Textiles India Private Limited,,Maharashtra,2013-10-26,Strike Off,200000
U77445KL2011PTC134935,Parvatiya Trading Private Limited,,Kerala,2011-10-19,Amalgamated,24300000
U87942KA2007PLC135072,Harbourly Textiles India Limited,,Karnataka,2007-05-12,Active,5300000
U12898WB2018PTC135209,Girnar Agro India Private Limited,,West Bengal,2018-09-02,Active,34100000
U35128RJ1992PTC135346,Jaldhara Infra Private Limited,,Rajasthan,1992-11-05,Active,35400000
U67246MH2007PTC135483,Aarohan Agro Private Limited,,Maharashtra,2007-06-20,Active,13900000
U70639DL1991PTC135620,Kaveriya Chemicals India Private Limited,,Delhi,1991-06-21,Under Liquidation,19800000
U90039GJ1989PTC135757,Kaveriya Software Private Limited,,Gujarat,1989-03-18,Amalgamated,23100000
U17167UP2001PTC135894,Tarangini Packaging Private Limited,,Uttar Pradesh,2001-10-25,Amalgamated,1400000
U58578KA1989PTC136031,Devgiri Software Private Limited,,Karnataka,1989-09-02,Under Liquidation,39300000
U13933MH1991PLC136168,Harbourly Logistics Limited,,Maharashtra,1991-06-14,Amalgamated,2800000
U27117GJ2000PLC136305,Everline Packaging India Limited,,Gujarat,2000-06-09,Active,48600000
U64181TN2000PTC136442,Orchidale Agro Private Limited,,Tamil Nadu,2000-10-01,Strike Off,21100000
U98761KA1993PTC136579,Rangoliya Logistics Private Limited,,Karnataka,1993-01-09,Under Liquidation,17000000
U20733UP1987PTC136716,Quillon Agro Private Limited,,Uttar Pradesh,1987-07-21,Under Liquidation,12500000
U83523UP2008PTC136853,Devgiri Agro Private Limited,,Uttar Pradesh,2008-05-25,Active,1500000
U36867UP2001PLC136990,Udayan Healthcare Limited,,Uttar Pradesh,2001-07-06,Active,4000000
U30482KA1988PTC137127,Zephyrus Software Private Limited,,Karnataka,1988-02-06,Amalgamated,3300000
U90804TG1989PTC137264,Everline Chemicals Private Limited,,Telangana,1989-06-14,Active,200000
U96628UP2019PTC137401,Quillon Steels India Private Limited,,Uttar Pradesh,2019-09-20,Under Liquidation,5100000
U96459MH2012PTC137538,Zephyrus Infra Private Limited,,Maharashtra,2012-01-10,Active,1600000
U10105KL2018PLC137675,Manthan Logistics Limited,,Kerala,2018-02-17,Amalgamated,30300000
U80695UP2020PTC137812,Quillon Chemicals Private Limited,Tarangini Software Pvt Ltd,Uttar Pradesh,2020-11-03,Active,400000
U37497DL2000PTC137949,Lotusfield Chemicals India Private Limited,Parvatiya Packaging Private Limited,Delhi,2000-12-06,Under Liquidation,15200000
U73134KA1985PLC138086,Indrayani Logistics Limited,,Karnataka,1985-01-20,Under Liquidation,18700000
U68150GJ2015PTC138223,Aarohan Electricals India Private Limited,,Gujarat,2015-09-05,Active,15000000
U86163MH2022PTC138360,Falconry Packaging Private Limited,,Maharashtra,2022-03-27,Active,36900000
U18229DL2008PLC138497,Lotusfield Trading India Limited,,Delhi,2008-03-12,Active,300000
U25734RJ2017PTC138634,Kaveriya Textiles Private Limited,,Rajasthan,2017-02-19,Active,10100000
U53453DL2009PTC138771,Lotusfield Logistics India Private Limited,,Delhi,2009-10-17,Amalgamated,31800000
U71451TN2007PTC138908,Vasundhra Steels Private Limited,,Tamil Nadu,2007-01-12,Active,28200000
U17836GJ2005PTC139045,Harbourly Software Private Limited,,Gujarat,2005-01-11,Active,31800000
U53223KL1998PTC139182,Girnar Software Private Limited,,Kerala,1998-12-23,Strike Off,11500000
U63063RJ2001PTC139319,Tarangini Software Private Limited,,Rajasthan,2001-11-25,Strike Off,12300000
U56965RJ2019PTC139456,Bluepeak Textiles Private Limited,Udayan Textiles Private Limited,Rajasthan,2019-11-04,Active,36100000
U54287WB1991PTC139593,Indrayani Electricals Private Limited,,West Bengal,1991-08-01,Active,23400000
U23400KL1986PTC139730,Westbrooke Packaging Private Limited,,Kerala,1986-10-27,Active,24600000
U58638TG1987PTC139867,Sahyadriya Foods Private Limited,Kaveriya Chemicals Private Limited,Telangana,1987-03-08,Strike Off,33500000
U49872DL1994PTC140004,Falconry Logistics India Private Limited,Girnar Chemicals Private Limited,Delhi,1994-06-28,Active,43500000
U21066DL2008PTC140141,Bluepeak Steels India Private Limited,,Delhi,2008-07-17,Under Liquidation,48300000
U42886WB2002PTC140278,Chandika Packaging India Private Limited,,West Bengal,2002-11-19,Under Liquidation,48700000
U59791RJ2022PTC140415,Parvatiya Software Private Limited,,Rajasthan,2022-06-09,Active,36000000
U54469UP2010PTC140552,Manthan Electricals India Private Limited,,Uttar Pradesh,2010-11-24,Under Liquidation,41200000
U85016WB1997PTC140689,Devgiri Packaging Private Limited,,West Bengal,1997-10-02,Strike Off,15000000
U20628UP2023PTC140826,Quillon Electricals Private Limited,,Uttar Pradesh,2023-01-08,Under Liquidation,10400000
U81354KA2004PTC140963,Lotusfield Packaging Private Limited,,Karnataka,2004-06-25,Amalgamated,44000000
U30258TG2003PTC141100,Girnar Foods India Private Limited,,Telangana,2003-08-17,Active,28700000
U18004TN2023PTC141237,Girnar Infra Private Limited,,Tamil Nadu,2023-04-02,Under Liquidation,14400000
U92869KA2004PTC141374,Everline Steels India Private Limited,,Karnataka,2004-03-24,Active,24400000
U27698TG2006PTC141511,Chandika Agro Private Limited,Everline Trading Pvt Ltd,Telangana,2006-07-26,Under Liquidation,6500000
U88284RJ2019PTC141648,Quillon Chemicals Private Limited,,Rajasthan,2019-04-13,Under Liquidation,23300000
U43669UP1991PTC141785,Everline Chemicals Private Limited,,Uttar Pradesh,1991-01-23,Amalgamated,40600000
U17190UP2011PTC141922,Orchidale Infra India Private Limited,,Uttar Pradesh,2011-04-20,Active,18600000
U85430KL1987PTC142059,Indrayani Healthcare Private Limited,Quillon Textiles Private Limited,Kerala,1987-12-19,Amalgamated,3000000
U49853GJ1988PTC142196,Bluepeak Packaging India Private Limited,Rangoliya Steels Private Limited,Gujarat,1988-05-17,Active,24000000
U66525TN1999PTC142333,Jaldhara Textiles Private Limited,,Tamil Nadu,1999-02-20,Active,46100000
U60724RJ2023PTC142470,Kaveriya Logistics Private Limited,Manthan Infra Private Limited,Rajasthan,2023-05-23,Amalgamated,40700000
U23387TN1996PLC142607,Falconry Trading Limited,,Tamil Nadu,1996-01-15,Active,1900000
U91028WB2016PTC142744,Tarangini Textiles Private Limited,,West Bengal,2016-01-27,Active,19000000
U44194RJ1995PTC142881,Jaldhara Healthcare Private Limited,,Rajasthan,1995-11-25,Active,18000000
U99803WB2021PTC143018,Quillon Software Private Limited,,West Bengal,2021-03-14,Active,24100000
U33701WB2020PTC143155,Udayan Electricals Private Limited,,West Bengal,2020-09-18,Active,24400000
U54976MH1996PTC143292,Quillon Packaging Private Limited,,Maharashtra,1996-01-27,Active,29100000
U19835RJ2017PTC143429,Indrayani Agro India Private Limited,,Rajasthan,2017-02-18,Amalgamated,6900000
U33615TN2016PTC143566,Zephyrus Foods Private Limited,,Tamil Nadu,2016-01-07,Active,43700000
U61927WB1987PTC143703,Sahyadriya Foods Private Limited,,West Bengal,1987-06-18,Strike Off,2500000
U83575UP2009PTC143840,Kaveriya Chemicals Private Limited,,Uttar Pradesh,2009-12-08,Active,14500000
U52047DL1997PTC143977,Manthan Chemicals Private Limited,,Delhi,1997-07-25,Active,18600000
U59649WB2003PTC144114,Tarangini Healthcare Private Limited,,West Bengal,2003-02-17,Strike Off,42900000
U72894GJ2012PTC144251,Devgiri Trading India Private Limited,,Gujarat,2012-09-21,Strike Off,21000000
U90728UP2015PTC144388,Tarangini Packaging Private Limited,,Uttar Pradesh,2015-10-08,Active,10700000
U32625GJ1999PTC144525,Rangoliya Textiles Private Limited,,Gujarat,1999-06-10,Strike Off,37400000
U48920KL2017PTC144662,Jaldhara Textiles Private Limited,,Kerala,2017-10-25,Active,2300000
U57465KA2014PTC144799,Lotusfield Chemicals Private Limited,,Karnataka,2014-04-21,Active,40500000
U30110DL2009PTC144936,Zephyrus Steels Private Limited,,Delhi,2009-04-23,Active,13800000
U96644TG2011PLC145073,Girnar Trading Limited,Indrayani Steels Limited,Telangana,2011-12-14,Active,800000
U78609RJ2019PTC145210,Harbourly Electricals Private Limited,,Rajasthan,2019-09-22,Active,15100000
U23343WB1989PTC145347,Orchidale Software Private Limited,,West Bengal,1989-05-24,Under Liquidation,12500000
U72470TG1995PTC145484,Aarohan Electricals India Private Limited,,Telangana,1995-06-02,Amalgamated,34100000
U46621GJ2024PTC145621,Lotusfield Packaging India Private Limited,Jaldhara Textiles Private Limited,Gujarat,2024-06-18,Active,21600000
U18067UP2010PTC145758,Quillon Steels Private Limited,,Uttar Pradesh,2010-09-25,Active,38300000
U69669GJ2023PTC145895,Westbrooke Packaging Private Limited,,Gujarat,2023-04-07,Active,12400000
U64897UP1993PTC146032,Vasundhra Logistics India Private Limited,,Uttar Pradesh,1993-02-09,Strike Off,7100000
U37637KL1990PTC146169,Orchidale Packaging Private Limited,,Kerala,1990-06-16,Under Liquidation,47300000
U84345TG1997PLC146306,Girnar Trading India Limited,,Telangana,1997-03-24,Active,11800000
U77062UP1999PTC146443,Vasundhra Infra Private Limited,,Uttar Pradesh,1999-02-03,Active,24600000
U27372DL2018PTC146580,Rangoliya Healthcare Private Limited,,Delhi,2018-12-10,Under Liquidation,28600000
U26741RJ2019PTC146717,Girnar Packaging India Private Limited,,Rajasthan,2019-11-08,Amalgamated,33700000
U43122DL1989PTC146854,Everline Agro India Private Limited,,Delhi,1989-01-07,Active,44200000
U66355MH2003PTC146991,Zephyrus Trading India Private Limited,Devgiri Electricals Private Limited,Maharashtra,2003-05-18,Under Liquidation,31500000
U10886GJ2013PTC147128,Kaveriya Chemicals India Private Limited,,Gujarat,2013-01-03,Active,41100000
U18082TG1996PTC147265,Harbourly Logistics Private Limited,,Telangana,1996-07-16,Active,39800000
U62560GJ2000PTC147402,Parvatiya Healthcare Private Limited,,Gujarat,2000-07-21,Strike Off,26700000
U64626RJ1994PTC147539,Manthan Electricals Private Limited,,Rajasthan,1994-12-20,Active,21900000
U77309DL1993PLC147676,Tarangini Chemicals Limited,,Delhi,1993-12-01,Active,6800000
U10578RJ2006PTC147813,Manthan Logistics Private Limited,,Rajasthan,2006-11-19,Active,14600000
U80127TN2004PTC147950,Indrayani Software Private Limited,,Tamil Nadu,2004-10-17,Active,2500000
U42962DL1987PTC148087,Harbourly Chemicals Private Limited,,Delhi,1987-11-16,Active,300000
U93335MH1997PTC148224,Yashodeep Steels Private Limited,,Maharashtra,1997-07-16,Strike Off,800000
U35214WB2011PLC148361,Udayan Chemicals India Limited,,West Bengal,2011-08-07,Active,36500000
U84331KA1987PTC148498,Nilgirica Foods Private Limited,,Karnataka,1987-09-06,Strike Off,40900000
U28442KL2011PTC148635,Falconry Logistics India Private Limited,,Kerala,2011-11-22,Active,29900000
U77904TG2017PTC148772,Sahyadriya Healthcare Private Limited,,Telangana,2017-06-06,Active,23300000
U93119GJ2020PTC148909,Zephyrus Healthcare India Private Limited,,Gujarat,2020-08-04,Active,11400000
U99851RJ1985PTC149046,Parvatiya Electricals Private Limited,,Rajasthan,1985-11-16,Under Liquidation,35700000
U68826DL1998PTC149183,Chandika Trading Private Limited,,Delhi,1998-02-07,Active,21100000
U29561TG2021PTC149320,Everline Software India Private Limited,,Telangana,2021-01-15,Under Liquidation,40500000
U34473GJ1999PLC149457,Sahyadriya Foods India Limited,,Gujarat,1999-03-23,Active,41800000
U42714GJ2022PTC149594,Westbrooke Textiles India Private Limited,,Gujarat,2022-04-16,Active,15200000
U66126DL1989PTC149731,Quillon Packaging India Private Limited,,Delhi,1989-03-06,Strike Off,39800000
U60065GJ2012PTC149868,Udayan Packaging Private Limited,Lotusfield Healthcare Pvt Ltd,Gujarat,2012-02-28,Under Liquidation,30100000
U22249TG2009PTC150005,Everline Packaging Private Limited,Vasundhra Agro Pvt Ltd,Telangana,2009-04-02,Under Liquidation,48900000
U59258KL1999PTC150142,Yashodeep Electricals India Private Limited,,Kerala,1999-11-06,Active,13800000
U58912MH2009PLC150279,Harbourly Agro India Limited,,Maharashtra,2009-06-28,Amalgamated,34500000
U30070KA2021PLC150416,Rangoliya Foods Limited,,Karnataka,2021-10-27,Amalgamated,43300000
U99128UP1986PTC150553,Devgiri Chemicals Private Limited,,Uttar Pradesh,1986-08-08,Under Liquidation,45100000
U20298TN2003PTC150690,Bluepeak Infra India Private Limited,,Tamil Nadu,2003-10-21,Active,43800000
U15686MH2006PTC150827,Orchidale Steels India Private Limited,Sahyadriya Software Private Limited,Maharashtra,2006-07-12,Active,25100000
U65809MH2001PTC150964,Devgiri Healthcare Private Limited,,Maharashtra,2001-09-15,Active,27600000
U53987GJ2022PTC151101,Devgiri Agro India Private Limited,Nilgirica Healthcare Private Limited,Gujarat,2022-03-15,Under Liquidation,34300000
U49057GJ2016PTC151238,Orchidale Steels Private Limited,,Gujarat,2016-03-17,Active,33700000
U51533UP2022PTC151375,Everline Software India Private Limited,,Uttar Pradesh,2022-09-18,Active,18800000
U94351WB2023PLC151512,Vasundhra Software Limited,,West Bengal,2023-07-22,Strike Off,23900000
U55060GJ1987PTC151649,Everline Agro Private Limited,Manthan Agro Pvt Ltd,Gujarat,1987-11-18,Strike Off,30400000
U51316GJ2005PLC151786,Harbourly Electricals Limited,,Gujarat,2005-12-04,Active,29600000
U24343UP2014PTC151923,Parvatiya Packaging Private Limited,,Uttar Pradesh,2014-08-14,Active,15100000
U51307DL2011PTC152060,Vasundhra Healthcare India Private Limited,,Delhi,2011-04-25,Amalgamated,42200000
U77027GJ2009PTC152197,Yashodeep Foods India Private Limited,,Gujarat,2009-02-28,Amalgamated,4900000
U77644KL2022PTC152334,Udayan Healthcare Private Limited,,Kerala,2022-12-17,Active,12000000
U86370TN2015PTC152471,Yashodeep Foods India Private Limited,Aarohan Foods Pvt Ltd,Tamil Nadu,2015-08-07,Active,6000000
U70824RJ1986PTC152608,Vasundhra Electricals Private Limited,,Rajasthan,1986-05-04,Active,26700000
U54185TN2012PLC152745,Yashodeep Agro Limited,,Tamil Nadu,2012-10-17,Active,500000
U40377MH1996PTC152882,Tarangini Packaging Private Limited,,Maharashtra,1996-12-27,Active,18000000
U72647TN2003PTC153019,Quillon Trading Private Limited,,Tamil Nadu,2003-01-24,Under Liquidation,11300000
U75793GJ2012PTC153156,Orchidale Steels Private Limited,,Gujarat,2012-06-18,Amalgamated,41300000
U63232DL2013PTC153293,Kaveriya Electricals Private Limited,Orchidale Logistics Pvt Ltd,Delhi,2013-09-19,Under Liquidation,7400000
U45725KA2023PLC153430,Jaldhara Electricals Limited,,Karnataka,2023-11-11,Strike Off,18000000
U29080UP1998PTC153567,Orchidale Software Private Limited,,Uttar Pradesh,1998-09-05,Active,13100000
U71110UP1997PTC153704,Parvatiya Software Private Limited,,Uttar Pradesh,1997-02-28,Under Liquidation,33000000
U31713TG2013PTC153841,Udayan Healthcare Private Limited,,Telangana,2013-12-15,Amalgamated,5900000
U90331WB2002PLC153978,Harbourly Textiles India Limited,,West Bengal,2002-02-14,Amalgamated,11600000
U21877DL1996PLC154115,Nilgirica Textiles Limited,Harbourly Infra Limited,Delhi,1996-08-17,Active,11000000
U17782DL2020PTC154252,Tarangini Steels Private Limited,,Delhi,2020-02-24,Active,12000000
U48161TG1999PTC154389,Sahyadriya Textiles Private Limited,Zephyrus Textiles Pvt Ltd,Telangana,1999-11-02,Strike Off,28100000
U52013DL2011PTC154526,Zephyrus Electricals Private Limited,,Delhi,2011-07-23,Strike Off,15000000
U49399DL2014PTC154663,Westbrooke Steels Private Limited,,Delhi,2014-02-28,Active,44800000
U75622MH2000PTC154800,Everline Steels Private Limited,Vasundhra Software Pvt Ltd,Maharashtra,2000-12-05,Active,27700000
U89024DL1997PTC154937,Tarangini Textiles India Private Limited,,Delhi,1997-02-25,Strike Off,34700000
U22375DL1995PLC155074,Falconry Steels Limited,,Delhi,1995-09-25,Active,8400000
U48178TN2017PTC155211,Manthan Textiles Private Limited,,Tamil Nadu,2017-11-26,Amalgamated,40200000
U36548UP1993PTC155348,Kaveriya Trading Private Limited,Rangoliya Steels Pvt Ltd,Uttar Pradesh,1993-05-02,Active,48000000
U83597KA1990PTC155485,Vasundhra Chemicals Private Limited,,Karnataka,1990-01-16,Active,12100000
U89020GJ2020PTC155622,Indrayani Foods Private Limited,,Gujarat,2020-03-15,Active,17400000
U78359TG1985PTC155759,Rangoliya Trading Private Limited,,Telangana,1985-01-05,Active,33600000
U76004KA2023PTC155896,Tarangini Steels India Private Limited,,Karnataka,2023-05-12,Active,19300000
U68176GJ1988PTC156033,Sahyadriya Textiles India Private Limited,,Gujarat,1988-03-13,Amalgamated,34100000
U92318TN2014PTC156170,Bluepeak Logistics India Private Limited,,Tamil Nadu,2014-03-02,Amalgamated,11300000
U92650GJ2013PTC156307,Kaveriya Software Private Limited,,Gujarat,2013-12-24,Active,8900000
U43087GJ2000PTC156444,Tarangini Agro Private Limited,Manthan Foods Pvt Ltd,Gujarat,2000-03-12,Amalgamated,24800000
U96968TN1999PTC156581,Aarohan Logistics India Private Limited,,Tamil Nadu,1999-06-05,Active,4700000
U61171KL2018PTC156718,Everline Textiles India Private Limited,,Kerala,2018-04-04,Amalgamated,13800000
U21285UP1992PTC156855,Orchidale Electricals (India) Private Limited,,Uttar Pradesh,1992-09-14,Active,4900000
U53916TG1986PTC156992,Jaldhara Agro Private Limited,,Telangana,1986-01-24,Active,700000
U98736TG2000PTC157129,Manthan Logistics Private Limited,Harbourly Trading Pvt Ltd,Telangana,2000-12-05,Active,32800000
U15726GJ2024PTC157266,Lotusfield Agro Private Limited,Rangoliya Steels Private Limited,Gujarat,2024-11-08,Under Liquidation,14100000
U40932UP2011PTC157403,Udayan Logistics Private Limited,,Uttar Pradesh,2011-02-13,Active,12300000
U59928MH2024PTC157540,Girnar Steels Private Limited,,Maharashtra,2024-01-22,Amalgamated,5600000
U67635DL2004PTC157677,Bluepeak Software Private Limited,,Delhi,2004-10-19,Active,45900000
U71724WB2016PTC157814,Yashodeep Healthcare Private Limited,,West Bengal,2016-01-17,Active,16500000
U32719MH1985PTC157951,Devgiri Infra Private Limited,,Maharashtra,1985-04-09,Under Liquidation,400000
U48506KL2005PTC158088,Chandika Electricals Private Limited,,Kerala,2005-09-06,Active,46500000
U93293UP1990PTC158225,Jaldhara Healthcare Private Limited,Yashodeep Logistics Pvt Ltd,Uttar Pradesh,1990-10-17,Strike Off,32000000
U57492WB1988PTC158362,Tarangini Logistics India Private Limited,Zephyrus Logistics Pvt Ltd,West Bengal,1988-02-25,Active,20200000
U63545DL2023PTC158499,Quillon Agro India Private Limited,,Delhi,2023-01-04,Under Liquidation,36000000
U94639MH2013PTC158636,Nilgirica Packaging Private Limited,,Maharashtra,2013-12-13,Amalgamated,35800000
U64651DL1994PTC158773,Parvatiya Steels Private Limited,,Delhi,1994-07-28,Active,37500000
U51928TN2003PTC158910,Yashodeep Software India Private Limited,,Tamil Nadu,2003-01-25,Amalgamated,5400000
U92036DL1992PTC159047,Harbourly Steels India Private Limited,,Delhi,1992-11-26,Amalgamated,32700000
U84481UP1999PTC159184,Westbrooke Healthcare Private Limited,,Uttar Pradesh,1999-02-24,Active,22400000
U68226KL1999PTC159321,Falconry Trading Private Limited,,Kerala,1999-09-13,Active,8600000
U17280KA2007PTC159458,Chandika Healthcare Private Limited,,Karnataka,2007-03-15,Strike Off,21800000
U59980TN1990PTC159595,Chandika Electricals India Private Limited,,Tamil Nadu,1990-01-11,Amalgamated,42100000
U67848KL2024PTC159732,Zephyrus Steels Private Limited,,Kerala,2024-09-14,Active,40100000
U53389TG2014PTC159869,Yashodeep Healthcare India Private Limited,Lotusfield Software Pvt Ltd,Telangana,2014-08-06,Strike Off,6500000
U91787TN1987PTC160006,Zephyrus Chemicals India Private Limited,,Tamil Nadu,1987-11-09,Active,46300000
U99653UP1997PTC160143,Chandika Software Private Limited,,Uttar Pradesh,1997-06-05,Active,18800000
U15732RJ1988PTC160280,Bluepeak Foods Private Limited,,Rajasthan,1988-02-24,Under Liquidation,22300000
U56674RJ1991PTC160417,Indrayani Chemicals Private Limited,,Rajasthan,1991-04-06,Active,11100000
U71287TN1999PLC160554,Udayan Agro (India) Limited,,Tamil Nadu,1999-08-11,Active,28900000
U42544RJ2007PTC160691,Yashodeep Foods Private Limited,,Rajasthan,2007-12-20,Active,45000000
U16054DL2019PTC160828,Westbrooke Chemicals Private Limited,,Delhi,2019-11-18,Active,22600000
U42591UP2003PTC160965,Quillon Logistics Private Limited,Falconry Electricals Private Limited,Uttar Pradesh,2003-03-24,Active,34700000
U81513WB1996PTC161102,Aarohan Infra (India) Private Limited,,West Bengal,1996-03-23,Active,25500000
U96193UP2022PTC161239,Kaveriya Electricals Private Limited,,Uttar Pradesh,2022-09-07,Active,400000
U86644WB2004PTC161376,Yashodeep Textiles Private Limited,,West Bengal,2004-11-21,Active,32900000
U45197TN1989PTC161513,Quillon Steels Private Limited,Harbourly Agro Pvt Ltd,Tamil Nadu,1989-04-11,Active,11000000
U66002MH2011PTC161650,Kaveriya Trading Private Limited,,Maharashtra,2011-08-08,Under Liquidation,36500000
U26229MH2020PTC161787,Harbourly Foods Private Limited,,Maharashtra,2020-09-11,Amalgamated,19800000
U52871TN2019PTC161924,Falconry Packaging Private Limited,,Tamil Nadu,2019-12-10,Under Liquidation,46000000
U98873UP2015PTC162061,Vasundhra Textiles Private Limited,,Uttar Pradesh,2015-05-23,Strike Off,2600000
U33749TN1987PTC162198,Girnar Steels Private Limited,,Tamil Nadu,1987-12-11,Active,7700000
U96730KL2011PTC162335,Rangoliya Textiles Private Limited,,Kerala,2011-10-25,Active,15700000
U13260RJ2016PTC162472,Quillon Chemicals Private Limited,,Rajasthan,2016-07-28,Active,33100000
U41337KA2002PTC162609,Chandika Steels Private Limited,,Karnataka,2002-08-11,Active,31400000
U94127WB2014PTC162746,Westbrooke Software Private Limited,,West Bengal,2014-04-05,Strike Off,8100000
U72119DL2022PTC162883,Harbourly Logistics Private Limited,,Delhi,2022-09-19,Strike Off,43200000
U69134MH2015PTC163020,Zephyrus Software Private Limited,Udayan Software Pvt Ltd,Maharashtra,2015-06-04,Active,31900000
U16289UP1994PTC163157,Manthan Chemicals Private Limited,,Uttar Pradesh,1994-07-21,Active,46600000
U47388UP2007PTC163294,Kaveriya Steels Private Limited,Harbourly Packaging Private Limited,Uttar Pradesh,2007-10-13,Amalgamated,5900000
U79601GJ1996PLC163431,Lotusfield Chemicals (India) Limited,Devgiri Chemicals Limited,Gujarat,1996-09-08,Active,47100000
U64535TN2022PTC163568,Yashodeep Software India Private Limited,,Tamil Nadu,2022-03-20,Active,41500000
U28700RJ2014PTC163705,Girnar Trading Private Limited,,Rajasthan,2014-06-25,Strike Off,8800000
U77207UP1990PTC163842,Indrayani Foods Private Limited,Quillon Foods Private Limited,Uttar Pradesh,1990-07-20,Amalgamated,26200000
U70390KA1988PTC163979,Westbrooke Foods (India) Private Limited,Quillon Agro Private Limited,Karnataka,1988-01-09,Amalgamated,16200000
U36960RJ1996PTC164116,Orchidale Textiles India Private Limited,,Rajasthan,1996-04-02,Active,26700000
U70674RJ1993PTC164253,Indrayani Agro India Private Limited,,Rajasthan,1993-01-22,Active,48900000
U97756TG1995PTC164390,Kaveriya Packaging India Private Limited,,Telangana,1995-12-26,Strike Off,44400000
U54583KL1989PTC164527,Vasundhra Infra Private Limited,,Kerala,1989-02-12,Strike Off,26500000
U74393MH2013PTC164664,Orchidale Chemicals India Private Limited,,Maharashtra,2013-04-11,Active,21800000
U31544KL1991PLC164801,Parvatiya Electricals India Limited,,Kerala,1991-07-14,Active,5000000
U87565DL2019PTC164938,Falconry Agro India Private Limited,Nilgirica Logistics Private Limited,Delhi,2019-02-04,Active,3600000
U46920DL2013PLC165075,Udayan Agro India Limited,,Delhi,2013-04-14,Active,7700000
U88166TG2004PTC165212,Indrayani Textiles (India) Private Limited,,Telangana,2004-02-01,Active,37800000
U97283DL1995PTC165349,Udayan Steels Private Limited,,Delhi,1995-01-23,Strike Off,1900000
U68654KA1998PTC165486,Manthan Foods India Private Limited,,Karnataka,1998-08-10,Active,17200000
U80723TN2002PTC165623,Indrayani Packaging India Private Limited,,Tamil Nadu,2002-01-01,Active,40800000
U80190KA2024PTC165760,Kaveriya Trading Private Limited,,Karnataka,2024-10-02,Active,36700000
U84360KL2007PTC165897,Vasundhra Chemicals Private Limited,,Kerala,2007-08-18,Active,31600000
U64138RJ2006PTC166034,Quillon Infra Private Limited,,Rajasthan,2006-05-09,Strike Off,42800000
U81194KL2021PLC166171,Lotusfield Steels Limited,,Kerala,2021-08-18,Amalgamated,46400000
U19068TN2023PTC166308,Vasundhra Textiles India Private Limited,,Tamil Nadu,2023-03-15,Active,5500000
U49302KL1994PLC166445,Aarohan Electricals India Limited,,Kerala,1994-08-26,Amalgamated,35600000
U39453GJ1997PTC166582,Orchidale Chemicals Private Limited,,Gujarat,1997-01-16,Strike Off,19000000
U61553KL1999PLC166719,Falconry Infra India Limited,,Kerala,1999-04-24,Active,9500000
U98433RJ2019PTC166856,Lotusfield Agro Private Limited,,Rajasthan,2019-05-28,Active,2400000
U17988DL1997PTC166993,Aarohan Steels Private Limited,,Delhi,1997-04-04,Active,49200000
U53191MH2017PTC167130,Yashodeep Healthcare India Private Limited,,Maharashtra,2017-11-16,Amalgamated,36100000
U93577TG2008PTC167267,Falconry Trading India Private Limited,,Telangana,2008-12-08,Active,34600000
U31132MH1999PTC167404,Rangoliya Chemicals Private Limited,,Maharashtra,1999-03-04,Amalgamated,26300000
U89670UP1998PTC167541,Indrayani Electricals Private Limited,Vasundhra Packaging Private Limited,Uttar Pradesh,1998-04-22,Active,16000000
U83648DL2019PTC167678,Zephyrus Textiles Private Limited,,Delhi,2019-01-26,Strike Off,43400000
U25735TG2009PTC167815,Udayan Chemicals India Private Limited,Orchidale Trading Private Limited,Telangana,2009-02-28,Active,45000000
U12678GJ2013PTC167952,Yashodeep Healthcare (India) Private Limited,,Gujarat,2013-04-22,Amalgamated,42200000
U32942KA1989PTC168089,Bluepeak Foods Private Limited,,Karnataka,1989-02-08,Active,12100000
U26974MH2011PTC168226,Yashodeep Steels India Private Limited,,Maharashtra,2011-09-05,Active,13500000
U49388TG1992PTC168363,Devgiri Infra India Private Limited,,Telangana,1992-08-25,Strike Off,18200000
U30439MH2002PTC168500,Aarohan Foods Private Limited,,Maharashtra,2002-05-15,Under Liquidation,22500000
U82483KL1990PLC168637,Parvatiya Foods Limited,,Kerala,1990-03-17,Under Liquidation,21700000
U83978KL2015PTC168774,Girnar Textiles Private Limited,,Kerala,2015-02-17,Strike Off,26700000
U32547RJ2023PTC168911,Yashodeep Chemicals Private Limited,Sahyadriya Infra Private Limited,Rajasthan,2023-09-26,Active,1600000
U52197KA2009PTC169048,Udayan Textiles India Private Limited,Indrayani Foods Private Limited,Karnataka,2009-03-17,Amalgamated,45700000
U33735DL1986PTC169185,Jaldhara Textiles Private Limited,,Delhi,1986-01-04,Active,35900000
U88539RJ1998PTC169322,Udayan Packaging Private Limited,,Rajasthan,1998-06-02,Under Liquidation,30900000
U75574TN2011PLC169459,Parvatiya Healthcare India Limited,,Tamil Nadu,2011-05-23,Active,5900000
U28295RJ2014PTC169596,Indrayani Chemicals Private Limited,,Rajasthan,2014-12-16,Active,31100000
U80635KL2019PTC169733,Vasundhra Healthcare Private Limited,Harbourly Electricals Pvt Ltd,Kerala,2019-10-05,Active,36300000
U17563RJ1992PTC169870,Jaldhara Steels Private Limited,,Rajasthan,1992-12-19,Active,19800000
U47042GJ2023PTC170007,Westbrooke Packaging India Private Limited,,Gujarat,2023-11-06,Active,17100000
U71702UP2017PLC170144,Indrayani Infra India Limited,Jaldhara Healthcare Limited,Uttar Pradesh,2017-07-26,Active,16500000
U56766TG2018PTC170281,Udayan Software Private Limited,,Telangana,2018-07-23,Active,19900000
U13791DL2006PTC170418,Falconry Packaging India Private Limited,,Delhi,2006-01-21,Active,13600000
U39604KA2014PTC170555,Orchidale Packaging India Private Limited,,Karnataka,2014-03-11,Under Liquidation,8200000
U54574UP2006PTC170692,Falconry Logistics India Private Limited,,Uttar Pradesh,2006-05-17,Active,4400000
U49764DL2015PTC170829,Yashodeep Agro Private Limited,,Delhi,2015-12-26,Active,2400000
U24572WB2003PTC170966,Devgiri Electricals Private Limited,,West Bengal,2003-09-27,Active,31900000
U36578TG1987PTC171103,Parvatiya Agro India Private Limited,,Telangana,1987-07-17,Active,30400000
U74859KA2005PLC171240,Chandika Logistics Limited,,Karnataka,2005-03-11,Amalgamated,7500000
U46570DL2021PTC171377,Girnar Textiles Private Limited,,Delhi,2021-06-20,Active,45800000
U59879KL2008PTC171514,Westbrooke Chemicals Private Limited,,Kerala,2008-05-10,Active,8800000
U55625WB2012PLC171651,Chandika Logistics Limited,,West Bengal,2012-07-08,Active,33500000
U53158WB1994PTC171788,Girnar Healthcare Private Limited,,West Bengal,1994-06-02,Active,48200000
U13682UP2005PLC171925,Orchidale Foods Limited,,Uttar Pradesh,2005-11-14,Strike Off,35200000
U52419TN2023PLC172062,Chandika Trading Limited,,Tamil Nadu,2023-05-21,Active,29100000
U44070UP2023PTC172199,Vasundhra Steels Private Limited,Manthan Electricals Private Limited,Uttar Pradesh,2023-11-07,Active,12300000
U41312GJ2012PTC172336,Lotusfield Foods Private Limited,Udayan Electricals Private Limited,Gujarat,2012-05-21,Under Liquidation,10700000
U43824KA2019PTC172473,Vasundhra Healthcare India Private Limited,,Karnataka,2019-04-11,Active,25400000
U41206RJ2018PTC172610,Everline Electricals Private Limited,,Rajasthan,2018-03-17,Active,18800000
U79927TG2015PTC172747,Westbrooke Steels India Private Limited,,Telangana,2015-09-15,Active,43200000
U47416MH2018PLC172884,Nilgirica Steels Limited,,Maharashtra,2018-02-20,Active,11100000
U39765UP1992PTC173021,Harbourly Textiles Private Limited,,Uttar Pradesh,1992-03-02,Active,36100000
U33914MH2021PTC173158,Sahyadriya Electricals Private Limited,,Maharashtra,2021-08-08,Strike Off,46800000
U59870MH2010PTC173295,Quillon Steels India Private Limited,,Maharashtra,2010-03-09,Active,1900000
U81496TG1999PTC173432,Rangoliya Textiles Private Limited,,Telangana,1999-09-03,Active,37500000
U22731TN2017PLC173569,Udayan Steels Limited,Falconry Software Limited,Tamil Nadu,2017-11-16,Active,14400000
U86225WB2009PTC173706,Bluepeak Infra Private Limited,,West Bengal,2009-10-24,Amalgamated,6300000
U33383KA2020PTC173843,Orchidale Healthcare India Private Limited,,Karnataka,2020-10-16,Active,16400000
U17177GJ1985PTC173980,Tarangini Electricals India Private Limited,Girnar Foods Pvt Ltd,Gujarat,1985-04-01,Amalgamated,9500000
U82121TN2018PTC174117,Devgiri Chemicals Private Limited,,Tamil Nadu,2018-01-25,Active,35100000
U81729KA1991PTC174254,Parvatiya Chemicals Private Limited,,Karnataka,1991-01-04,Active,42400000
U60232MH1985PTC174391,Udayan Foods Private Limited,,Maharashtra,1985-06-20,Under Liquidation,28300000
U73067MH2021PTC174528,Rangoliya Agro India Private Limited,,Maharashtra,2021-11-26,Active,9900000
U97818GJ1987PTC174665,Everline Agro Private Limited,,Gujarat,1987-05-27,Under Liquidation,29500000
U67253KL2000PLC174802,Sahyadriya Agro Limited,,Kerala,2000-07-08,Active,11000000
U35034KL2015PTC174939,Kaveriya Infra Private Limited,,Kerala,2015-02-26,Under Liquidation,49900000
U80484KL2003PTC175076,Udayan Agro Private Limited,,Kerala,2003-06-07,Active,3300000
U60933GJ1991PTC175213,Everline Textiles (India) Private Limited,,Gujarat,1991-04-09,Active,15500000
U15537DL2021PTC175350,Sahyadriya Steels Private Limited,,Delhi,2021-03-04,Under Liquidation,38000000
U95914UP2005PLC175487,Indrayani Textiles (India) Limited,,Uttar Pradesh,2005-01-11,Amalgamated,15400000
U81184RJ1997PLC175624,Lotusfield Steels Limited,,Rajasthan,1997-05-14,Active,49900000
U42931RJ2008PTC175761,Manthan Logistics India Private Limited,,Rajasthan,2008-06-11,Amalgamated,11800000
U76073DL2005PTC175898,Orchidale Healthcare India Private Limited,Westbrooke Chemicals Private Limited,Delhi,2005-12-17,Strike Off,1400000
U73928TG1996PTC176035,Kaveriya Steels Private Limited,,Telangana,1996-08-24,Amalgamated,49300000
U20168UP2022PTC176172,Girnar Logistics India Private Limited,Westbrooke Trading Private Limited,Uttar Pradesh,2022-12-05,Strike Off,6600000
U11167MH2022PTC176309,Everline Logistics Private Limited,,Maharashtra,2022-10-17,Active,1700000
U62416MH2003PTC176446,Harbourly Chemicals India Private Limited,,Maharashtra,2003-04-08,Active,3500000
U79363DL2021PTC176583,Yashodeep Chemicals Private Limited,,Delhi,2021-12-12,Under Liquidation,23800000
U70567UP2022PTC176720,Chandika Textiles India Private Limited,,Uttar Pradesh,2022-05-01,Amalgamated,41100000
U86806TN2019PTC176857,Vasundhra Packaging India Private Limited,Everline Agro Private Limited,Tamil Nadu,2019-10-15,Active,13800000
U92391RJ2004PTC176994,Indrayani Chemicals Private Limited,Lotusfield Steels Pvt Ltd,Rajasthan,2004-08-10,Amalgamated,22200000
U89253WB2024PTC177131,Parvatiya Trading (India) Private Limited,,West Bengal,2024-09-10,Strike Off,7800000
U34593KL2000PTC177268,Manthan Agro India Private Limited,,Kerala,2000-02-11,Strike Off,600000
U45900GJ1986PLC177405,Orchidale Logistics India Limited,Parvatiya Textiles Limited,Gujarat,1986-10-05,Under Liquidation,39700000
U60298KA1989PTC177542,Indrayani Infra India Private Limited,,Karnataka,1989-07-26,Active,29300000
U59802GJ1987PTC177679,Chandika Trading Private Limited,,Gujarat,1987-07-11,Under Liquidation,30800000
U55246UP2014PLC177816,Sahyadriya Steels India Limited,,Uttar Pradesh,2014-02-12,Strike Off,40200000
U45284KA1992PLC177953,Jaldhara Software Limited,Parvatiya Foods Limited,Karnataka,1992-08-17,Active,14200000
U82471KL2017PTC178090,Bluepeak Trading India Private Limited,,Kerala,2017-03-27,Under Liquidation,45400000
U28050GJ2000PTC178227,Rangoliya Chemicals Private Limited,Indrayani Healthcare Private Limited,Gujarat,2000-06-03,Under Liquidation,45200000
U49503GJ2005PTC178364,Devgiri Healthcare Private Limited,Parvatiya Foods Private Limited,Gujarat,2005-09-07,Active,11600000
U28743DL2016PLC178501,Zephyrus Electricals India Limited,,Delhi,2016-03-12,Active,6600000
U96869UP1985PTC178638,Parvatiya Packaging India Private Limited,Aarohan Foods Pvt Ltd,Uttar Pradesh,1985-05-25,Active,5400000
U72407GJ2001PTC178775,Sahyadriya Foods Private Limited,,Gujarat,2001-01-09,Under Liquidation,33700000
U83181KL2017PTC178912,Bluepeak Steels Private Limited,,Kerala,2017-06-13,Active,25700000
U75758GJ2022PTC179049,Everline Chemicals (India) Private Limited,,Gujarat,2022-07-28,Active,19500000
U80286UP1986PTC179186,Udayan Steels India Private Limited,Rangoliya Logistics Private Limited,Uttar Pradesh,1986-01-28,Active,8400000
U10262TG1989PTC179323,Quillon Steels Private Limited,,Telangana,1989-12-10,Under Liquidation,15500000
U54312TN2010PTC179460,Orchidale Steels (India) Private Limited,,Tamil Nadu,2010-06-07,Active,19200000
U75012KL1992PLC179597,Bluepeak Agro Limited,,Kerala,1992-11-28,Amalgamated,36500000
U81469RJ2021PTC179734,Sahyadriya Infra India Private Limited,,Rajasthan,2021-03-18,Active,16000000
U56181UP1985PTC179871,Nilgirica Packaging Private Limited,Manthan Healthcare Pvt Ltd,Uttar Pradesh,1985-07-25,Amalgamated,48600000
U91585RJ2016PTC180008,Vasundhra Steels India Private Limited,,Rajasthan,2016-01-05,Active,2600000
U56425UP2021PTC180145,Harbourly Foods Private Limited,,Uttar Pradesh,2021-12-12,Active,17000000
U35068KA2008PTC180282,Tarangini Chemicals Private Limited,,Karnataka,2008-08-10,Under Liquidation,31600000
U88446RJ1997PTC180419,Yashodeep Agro Private Limited,,Rajasthan,1997-07-24,Active,16600000
U24342WB1990PLC180556,Yashodeep Foods Limited,Harbourly Electricals Limited,West Bengal,1990-07-03,Under Liquidation,1300000
U94166RJ1997PTC180693,Rangoliya Textiles Private Limited,,Rajasthan,1997-07-21,Active,24900000
U40733RJ1986PTC180830,Vasundhra Agro Private Limited,,Rajasthan,1986-05-16,Strike Off,24900000
U17006TN2015PTC180967,Nilgirica Steels India Private Limited,Bluepeak Chemicals Pvt Ltd,Tamil Nadu,2015-06-27,Strike Off,47800000
U38567GJ1992PLC181104,Manthan Infra Limited,,Gujarat,1992-04-13,Active,17500000
U62592UP1985PTC181241,Westbrooke Steels Private Limited,,Uttar Pradesh,1985-12-21,Amalgamated,15200000
U25671UP2001PTC181378,Westbrooke Infra India Private Limited,Rangoliya Infra Private Limited,Uttar Pradesh,2001-02-23,Active,4400000
U64234WB1998PTC181515,Chandika Textiles Private Limited,,West Bengal,1998-01-04,Active,4200000
U48131KA2018PTC181652,Chandika Textiles Private Limited,,Karnataka,2018-11-04,Active,45300000
U28346DL1997PTC181789,Falconry Software India Private Limited,,Delhi,1997-03-11,Active,12100000
U72868GJ2008PLC181926,Devgiri Healthcare India Limited,Yashodeep Infra Limited,Gujarat,2008-03-25,Amalgamated,9000000
U33535DL1998PTC182063,Falconry Software Private Limited,,Delhi,1998-02-05,Active,35900000

---

## Assistant

_Dec 23, 2026, 2:55 PM_

Your CSV contains **600 company records** with these columns:

| Column | Purpose |  
|---|---|  
| `company_number` | Unique company identification number |  
| `name` | Current company name |  
| `old_name` | Previous company name |  
| `state` | Registered state |  
| `incorporated` | Incorporation date |  
| `status` | Company status |  
| `paid_up_capital_inr` | Paid-up capital in INR |

I'll build the website around these exact columns. It will support typo-tolerant searches, filtering, and company details without requiring a backend or database.

## 1. Download your website

**Complete project**  
_(Ready to use)_

**Company Finder Project.zip**  
_Includes all three code files, your CSV and setup instructions._

[Download](sandbox:/mnt/data/company-finder.zip)

---

**Individual files**

`index.html`

[Download](sandbox:/mnt/data/company-finder/index.html)

`style.css`

[Download](sandbox:/mnt/data/company-finder/style.css)

`script.js`

[Download](sandbox:/mnt/data/company-finder/script.js)

`companies.csv`

[Download](sandbox:/mnt/data/company-finder/companies.csv)

`README.txt`

[Download](sandbox:/mnt/data/company-finder/README.txt)

## 2. Website features

The implementation includes:

- **Fuzzy search:** Handles spelling mistakes in company names, previous names and company numbers.  
- **Company identification:** Displays current name, previous name, company number, state, status, incorporation date and paid-up capital.  
- **Filters:** Filter by state and company status independently or together.  
- **Empty search handling:** Explains why no companies matched and suggests what to try next.  
- **Responsive design:** Two-column company cards on larger screens and a single-column layout on phones.  
- **Copy company number:** Copy a company's identification number with one click.  
- **Replace CSV:** Load another compatible CSV without changing the source code.  
- **Load more:** Displays 24 records at a time.

## 3. How to run it in VS Code

**Step 1.** Download and extract `company-finder.zip`.

**Step 2.** Open the extracted `company-finder` folder in VS Code.

Your folder structure should look like this:

```text
company-finder/
│
├── index.html
├── style.css
├── script.js
├── companies.csv
└── README.txt
```

**Step 3.** Install the VS Code extension:

[![Visual Studio Code extensions that will increase your productivity 🧵👇 Which one is your favourite? h... - Poonam Soni | Rattibha](https://pbs.twimg.com/media/FgTxET6VIAAUg59.jpg)](https://en.rattibha.com/thread/1586683588799389696)

**Live Server**

By Ritwick Dey

[Open VS Code extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer)

**Step 4.** Right-click `index.html` and select **Open with Live Server**.

Your website will open in your browser.

## 4. Dependencies required

_(No npm dependencies required)_

You do not need to install React, Node.js, Express, MongoDB, or any other packages.

You only need:  
- VS Code  
- Live Server extension  
- A modern browser (Chrome recommended)

The website loads your CSV directly in the browser. Google Fonts are optional; fallback fonts work without an internet connection.

## 5. Testing performed

I checked the 600 CSV records and tested:

- Searching with a misspelled company name.  
- Searching using an old company name.  
- Searching with an incorrect company number character.  
- Exact company number searches.  
- State and status filtering.

All these search and filtering checks passed.

**One important note:** This is a local company directory based on your supplied CSV. It does not fetch or verify live company information from the Ministry of Corporate Affairs.

**You can start by downloading the complete ZIP and opening its folder in VS Code.**

---

## Human

_Dec 23, 2026, 3:35 PM_

![image.webp](data:image/webp;base64,UklGRqADAABXRUJQVlA4WAoAAAAgAAAAoQAARwAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggsgEAAPANAJ0BKqIASAA+bTaXSSQioiEjkriogA2JaQDUp0qtrHTAOjK9Tb//5MxUBQAHtdLFJ3yiYW0DvNcCwhcUL1AI8Rl0D6QaVyyv7FMAJVGWu1HoYnPaLg1OPMvEeJl7R8WWUWIxVq+OejQrcNQl6KMG7IoqlUkQAAD+/DCmxAB5BvjC84tyeUeCmWMJxiBGwPujPWvgQZ+J+Xq8jNWehy7yDj0G6F6Q/KIIhpVF8BO/qL2soQ3SxELaO0A2TJx7w4to3woNywbkosPfpkLOU1rid5WDWomSDI9nwc9XZs/KdnZDW2bKwLn2qTFruh1i5YqJ8ZDpiGMFSIZPgxnHkx4K7sN4et2tIX5KiOoj4hWX5C9cG/PRJfpTntiP2U0+OKEFwaIgXP9dtjyrSNX/duj+B3SYng6HEIyNZJ5d4gH0R57osR2h6h0IzLjRXWuOv+zGLsciQ9kQL2GOm/IumUrhicYQO9TRoZ8ZoNacp38MCCsbCZZtNtVZPkDHmsxZmVaCUJY7VCBwzx3YZ5fWskq5kV5hlpvaNGbFUboqqjN0m2+CQcbS1kiqNnBg2SUYAAAA)

when i hover on search input field, it is showing 1 extra X sign, i want to remove this

---

## Assistant

_Dec 23, 2026, 3:35 PM_

Fixed! The issue was caused by Chrome displaying its **native search clear button** alongside your website's custom clear button.

I've updated `style.css` to hide the browser's extra X while keeping your website's original clear button.

**Updated files:**

- [Download updated style.css](sandbox:/mnt/data/company-finder/style.css)  
- [Download updated complete project ZIP](sandbox:/mnt/data/company-finder.zip)

The CSS fix is:

```css
.search-box input[type="search"]::-webkit-search-cancel-button {
  -webkit-appearance: none;
  appearance: none;
  display: none;
}
```

**To apply:** Replace your existing `style.css` with the updated one and refresh your browser using `Ctrl + Shift + R`.

Your original clear button will continue working normally.

---

## Human

_Dec 23, 2026, 3:37 PM_

this is my current style.css tell me what to update in this in order to remove that cross(X) sign

**File: `Pasted text(1).txt`**

@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');

:root {
  --page: #f5f7fb;
  --surface: #ffffff;
  --surface-soft: #f8faff;
  --ink: #172033;
  --muted: #65718a;
  --muted-light: #8d97aa;
  --line: #e6eaf1;
  --accent: #4259d7;
  --accent-dark: #3348bd;
  --accent-soft: #eef1ff;
  --green: #16835d;
  --green-soft: #eaf7f1;
  --amber: #a96512;
  --amber-soft: #fff5e6;
  --red: #b84747;
  --red-soft: #fff0ef;
  --violet: #7654b5;
  --violet-soft: #f3effb;
  --shadow: 0 12px 36px rgba(31, 48, 91, .055);
  --radius: 18px;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  background: var(--page);
  color: var(--ink);
  font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  font-size: 15px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}
button, input, select { font: inherit; }
button, select, label { -webkit-tap-highlight-color: transparent; }
button:focus-visible, input:focus-visible, select:focus-visible, a:focus-visible, .upload-button:focus-within {
  outline: 3px solid rgba(66, 89, 215, .22);
  outline-offset: 2px;
}

.topbar {
  height: 76px;
  padding: 0 max(28px, calc((100vw - 1180px) / 2));
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #e9edf4;
  background: rgba(255, 255, 255, .88);
}
.brand { display: inline-flex; align-items: center; gap: 11px; text-decoration: none; color: inherit; }
.brand-mark {
  width: 36px; height: 36px; display: grid; place-items: center; border-radius: 11px;
  background: var(--accent); color: #fff; font-family: 'Manrope', sans-serif; font-size: 20px; font-weight: 800;
  box-shadow: 0 5px 12px rgba(66, 89, 215, .22);
}
.brand-name { font-family: 'Manrope', sans-serif; font-size: 17px; letter-spacing: -.65px; font-weight: 800; }
.brand-name span { color: var(--accent); }
.topbar-right { display: flex; align-items: center; gap: 22px; }
.local-indicator { display: flex; align-items: center; gap: 8px; color: var(--muted); font-size: 12px; font-weight: 600; }
.indicator-dot { width: 7px; height: 7px; border-radius: 50%; display: inline-block; background: #1eaa75; box-shadow: 0 0 0 3px rgba(30, 170, 117, .11); flex: 0 0 auto; }
.upload-button {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 9px 13px;
  border: 1px solid var(--line); border-radius: 10px; background: #fff; color: #34405a;
  font-size: 12px; font-weight: 700; cursor: pointer; transition: .18s ease;
}
.upload-button:hover { border-color: #c4ccef; background: #f9faff; color: var(--accent); }
.upload-button svg { width: 15px; height: 15px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.visually-hidden { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }

.page-shell { width: min(1180px, calc(100% - 56px)); margin: 0 auto; }
.hero { display: flex; align-items: center; justify-content: space-between; gap: 36px; padding: 58px 0 38px; }
.hero-copy { max-width: 690px; }
.eyebrow { display: flex; align-items: center; gap: 9px; margin-bottom: 14px; color: var(--accent); font-size: 10px; font-weight: 800; letter-spacing: 1.7px; }
.eyebrow-line { width: 19px; height: 2px; border-radius: 3px; background: var(--accent); }
h1, h2, h3, p { margin-top: 0; }
h1 { margin-bottom: 13px; font-family: 'Manrope', sans-serif; font-size: clamp(34px, 4.2vw, 49px); line-height: 1.13; letter-spacing: -2.3px; font-weight: 800; }
h1 span { color: var(--accent); }
.hero-description { max-width: 610px; margin-bottom: 0; color: var(--muted); font-size: 15px; line-height: 1.75; }
.dataset-card {
  width: 247px; flex: 0 0 247px; padding: 18px 19px 15px; border: 1px solid #e8ebf3; border-radius: 16px;
  background: var(--surface); box-shadow: var(--shadow);
}
.dataset-icon { width: 34px; height: 34px; display: grid; place-items: center; margin-bottom: 11px; border-radius: 10px; background: var(--accent-soft); color: var(--accent); }
.dataset-icon svg { width: 19px; height: 19px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
.dataset-number { font-family: 'Manrope', sans-serif; font-size: 26px; font-weight: 800; line-height: 1.15; letter-spacing: -.8px; }
.dataset-label { margin-top: 3px; color: var(--muted); font-size: 11px; }
.dataset-divider { height: 1px; margin: 14px 0 11px; background: var(--line); }
.dataset-foot { display: flex; align-items: center; gap: 8px; color: #63708a; font-size: 10px; font-weight: 600; }

.search-panel { padding: 23px 25px 20px; border: 1px solid #e6eaf2; border-radius: var(--radius); background: var(--surface); box-shadow: var(--shadow); }
.search-label { display: block; margin-bottom: 9px; color: #29334b; font-size: 15px; font-weight: 700; }
.search-box { min-height: 56px; display: flex; align-items: center; gap: 13px; padding: 0 15px; border: 1.5px solid #dce2ef; border-radius: 12px; background: #fbfcff; transition: .2s ease; }
.search-box:focus-within { border-color: #8290e8; background: #fff; box-shadow: 0 0 0 4px rgba(66, 89, 215, .08); }
.search-icon { width: 20px; height: 20px; flex: 0 0 auto; fill: none; stroke: #78849d; stroke-width: 1.8; stroke-linecap: round; }
.search-box input { width: 100%; min-width: 0; padding: 14px 0; border: 0; outline: 0; color: var(--ink); background: transparent; font-size: 14px; }
.search-box input::placeholder { color: #9aa4b7; }
.clear-search { width: 27px; height: 27px; flex: 0 0 auto; border: 0; border-radius: 7px; color: #64708a; background: #edf0f6; cursor: pointer; }
.clear-search:hover { color: var(--accent); background: var(--accent-soft); }
.search-shortcut { flex: 0 0 auto; padding: 4px 7px; border: 1px solid #e6eaf2; border-radius: 6px; color: #96a0b3; background: #fff; font-size: 9px; letter-spacing: .7px; }
.search-hint { margin: 8px 0 18px 2px; color: var(--muted-light); font-size: 13px; }
.filter-row { display: flex; align-items: flex-end; gap: 14px; }
.filter-group { width: min(245px, 28%); }
.filter-group label { display: block; margin-bottom: 6px; color: #626e86; font-size: 13px; font-weight: 700; }
.select-wrap { position: relative; }
.select-wrap select { width: 100%; height: 40px; appearance: none; padding: 0 35px 0 12px; border: 1px solid #e2e7f0; border-radius: 9px; outline: none; color: #34405a; background: #fff; font-size: 12px; font-weight: 600; cursor: pointer; }
.select-wrap select:focus { border-color: #8290e8; }
.select-wrap svg { position: absolute; top: 13px; right: 11px; width: 14px; height: 14px; pointer-events: none; fill: none; stroke: #7b879c; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.reset-button { height: 40px; display: inline-flex; align-items: center; gap: 7px; padding: 0 11px; border: 0; border-radius: 9px; color: #6a7590; background: transparent; font-size: 11px; font-weight: 700; cursor: pointer; transition: .15s ease; }
.reset-button:hover { color: var(--accent); background: var(--accent-soft); }
.reset-button svg { width: 15px; height: 15px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }

.results-section { padding: 36px 0 0; }
.results-heading { display: flex; align-items: flex-end; justify-content: space-between; gap: 20px; margin-bottom: 18px; }
.results-title-row { display: flex; align-items: center; gap: 11px; }
.results-heading h2 { margin: 0; font-family: 'Manrope', sans-serif; font-size: 20px; font-weight: 800; letter-spacing: -.6px; }
.result-count { padding: 4px 8px; border-radius: 20px; color: var(--accent); background: var(--accent-soft); font-size: 10px; font-weight: 800; }
.results-summary { margin: 5px 0 0; color: var(--muted); font-size: 11px; }
.results-note { display: flex; align-items: center; gap: 7px; padding-bottom: 3px; color: #78849a; font-size: 12px; font-weight: 600; }
.note-check { display: grid; place-items: center; width: 16px; height: 16px; border-radius: 50%; color: var(--green); background: var(--green-soft); font-size: 10px; font-weight: 800; }
.results-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 13px; }
.company-card { min-width: 0; padding: 18px 19px 16px; border: 1px solid #e7ebf2; border-radius: 14px; background: var(--surface); box-shadow: 0 5px 18px rgba(31, 48, 91, .025); transition: transform .18s ease, box-shadow .18s ease, border-color .18s ease; }
.company-card:hover { transform: translateY(-2px); border-color: #d7ddf1; box-shadow: 0 11px 26px rgba(31, 48, 91, .075); }
.card-topline { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
.company-name { margin: 0; color: #1c2740; font-family: 'Manrope', sans-serif; font-size: 15px; line-height: 1.42; font-weight: 800; letter-spacing: -.25px; overflow-wrap: anywhere; }
.status-badge { display: inline-flex; align-items: center; gap: 5px; flex: 0 0 auto; max-width: 155px; padding: 5px 8px; border-radius: 20px; font-size: 12px; line-height: 1.2; font-weight: 800; white-space: nowrap; }
.status-badge::before { content: ''; width: 5px; height: 5px; border-radius: 50%; background: currentColor; }
.status-active { color: var(--green); background: var(--green-soft); }
.status-strike-off { color: var(--red); background: var(--red-soft); }
.status-amalgamated { color: var(--violet); background: var(--violet-soft); }
.status-under-liquidation { color: var(--amber); background: var(--amber-soft); }
.status-other { color: #59657d; background: #eff2f7; }
.old-name { margin: 7px 0 0; color: #7b668f; font-size: 12px; overflow-wrap: anywhere; }
.old-name strong { color: #6f5b82; font-weight: 700; }
.company-number-row { display: flex; align-items: center; gap: 7px; margin: 14px 0 13px; padding: 8px 9px; border-radius: 8px; background: #f7f8fc; }
.company-number-label { color: #8993a7; font-size: 11px; font-weight: 700; white-space: nowrap; }
.company-number { min-width: 0; color: #47536d; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 11px; overflow-wrap: anywhere; }
.copy-button { width: 25px; height: 25px; display: grid; place-items: center; flex: 0 0 auto; margin-left: auto; border: 0; border-radius: 6px; color: #8290a7; background: transparent; cursor: pointer; }
.copy-button:hover { color: var(--accent); background: #e9edff; }
.copy-button svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
.copy-button.copied { color: var(--green); background: var(--green-soft); }
.card-details { display: grid; grid-template-columns: 1fr 1fr; gap: 12px 16px; }
.detail-item { min-width: 0; }
.detail-label { display: block; margin-bottom: 3px; color: #939caf; font-size: 12px; font-weight: 700; letter-spacing: .2px; text-transform: uppercase; }
.detail-value { display: block; color: #3d4961; font-size: 12px; font-weight: 600; overflow-wrap: anywhere; }
.empty-state { margin-top: 8px; padding: 44px 20px; border: 1px dashed #d9dfeb; border-radius: 16px; background: rgba(255,255,255,.68); text-align: center; }
.empty-icon { width: 48px; height: 48px; display: grid; place-items: center; margin: 0 auto 14px; border-radius: 15px; color: #8490ac; background: #edf0f7; }
.empty-icon svg { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; }
.empty-state h3 { margin-bottom: 6px; font-family: 'Manrope', sans-serif; font-size: 19px; font-weight: 800; }
.empty-state > p { margin-bottom: 17px; color: var(--muted); font-size: 12px; }
.try-next { display: inline-block; padding: 14px 18px; border-radius: 10px; background: #f3f5fa; text-align: left; }
.try-next strong { display: block; margin-bottom: 6px; color: #495570; font-size: 11px; }
.try-next ul { margin: 0; padding-left: 17px; color: #68748c; font-size: 11px; line-height: 1.8; }
.primary-button { margin-top: 18px; padding: 10px 15px; border: 0; border-radius: 9px; color: #fff; background: var(--accent); font-size: 11px; font-weight: 700; cursor: pointer; transition: background .15s ease; }
.primary-button:hover { background: var(--accent-dark); }
.load-more-wrap { display: flex; justify-content: center; padding: 24px 0 4px; }
.load-more-button { padding: 10px 17px; border: 1px solid #dfe4ef; border-radius: 9px; color: #4f5c78; background: #fff; font-size: 11px; font-weight: 700; cursor: pointer; }
.load-more-button:hover { border-color: #c4ccef; color: var(--accent); background: #fafbff; }
.page-footer { display: flex; justify-content: space-between; gap: 20px; padding: 32px 0 24px; color: #98a1b2; font-size: 10px; }
.page-footer span:first-child { color: #77829a; font-weight: 700; }
.noscript-message { margin: 20px; padding: 15px; border-radius: 10px; color: #8d3434; background: #fff0ef; text-align: center; }

@media (max-width: 760px) {
  .topbar { height: 66px; padding: 0 20px; }
  .topbar-right { gap: 12px; }
  .local-indicator { display: none; }
  .page-shell { width: min(100% - 36px, 620px); }
  .hero { align-items: flex-start; flex-direction: column; gap: 23px; padding: 39px 0 27px; }
  h1 { font-size: clamp(34px, 8vw, 44px); letter-spacing: -1.7px; }
  .hero-description { font-size: 13px; }
  .dataset-card { width: 100%; display: grid; grid-template-columns: auto 1fr; align-items: center; column-gap: 12px; padding: 13px 15px; }
  .dataset-icon { grid-row: 1 / span 2; margin: 0; }
  .dataset-number { font-size: 21px; }
  .dataset-label { margin: 0; }
  .dataset-divider { display: none; }
  .dataset-foot { grid-column: 2; margin-top: 4px; }
  .search-panel { padding: 18px 16px 15px; border-radius: 14px; }
  .search-box { gap: 9px; min-height: 52px; padding: 0 11px; }
  .search-box input { font-size: 12px; }
  .search-shortcut { display: none; }
  .filter-row { display: grid; grid-template-columns: 1fr 1fr; gap: 11px; }
  .filter-group { width: auto; }
  .reset-button { grid-column: 1 / -1; justify-self: start; height: 31px; padding-left: 1px; }
  .results-section { padding-top: 29px; }
  .results-heading { align-items: flex-start; }
  .results-note { display: none; }
  .results-heading h2 { font-size: 18px; }
  .results-grid { grid-template-columns: 1fr; gap: 10px; }
  .company-card { padding: 16px; }
  .page-footer { flex-direction: column; gap: 5px; padding-top: 26px; }
}

@media (max-width: 390px) {
  .topbar { padding: 0 14px; }
  .page-shell { width: calc(100% - 28px); }
  .brand-name { font-size: 15px; }
  .upload-button { padding: 8px 9px; font-size: 10px; }
  .upload-button svg { width: 13px; height: 13px; }
  .card-topline { gap: 8px; }
  .company-name { font-size: 14px; }
  .status-badge { max-width: 120px; font-size: 8px; }
  .company-number-row { gap: 5px; }
  .company-number-label { font-size: 8px; }
  .company-number { font-size: 9px; }
}

---

## Assistant

_Dec 23, 2026, 3:37 PM_

In your current `style.css`, find this section around **line 98–101**:

```css
.search-box input {
  width: 100%;
  min-width: 0;
  padding: 14px 0;
  border: 0;
  outline: 0;
  color: var(--ink);
  background: transparent;
  font-size: 14px;
}

.search-box input::placeholder {
  color: #9aa4b7;
}
```

**Add this CSS immediately after `.search-box input::placeholder`:**

```css
/* Remove the browser's default search clear (X) button */
.search-box input[type="search"]::-webkit-search-cancel-button {
  -webkit-appearance: none;
  appearance: none;
  display: none;
}
```

That's it!

**What this does:**  
- Removes Chrome's default X button from the search input.  
- Keeps your custom `.clear-search` button working.  
- Does not affect other input fields.

Save `style.css` and refresh your browser using **Ctrl + Shift + R**.

---

## Human

_Dec 23, 2026, 3:58 PM_

![image.webp](data:image/webp;base64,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)

i want that when i click on copy button to company number, it should change the icon to ✓, currently it is changing the copy icon to green which is not clearly visible

---

## Assistant

_Dec 23, 2026, 3:58 PM_

You need to make a small change in **both `script.js` and `style.css`**.

Currently, your JavaScript only adds the `copied` class, which changes the icon's color to green. We'll make it replace the copy SVG with a **✓ checkmark** after successful copying.

### 1. Update `script.js`

Find the existing copy-button event listener around **line 345**:

```javascript
elements.grid.addEventListener('click', async event => {
  // Existing copy button code
});
```

Replace the entire event listener with:

```javascript
elements.grid.addEventListener('click', async event => {
  const button = event.target.closest('[data-copy]');
  if (!button) return;

  const value = button.dataset.copy;

  // Save the original copy icon
  const originalIcon = button.dataset.originalIcon || button.innerHTML;
  button.dataset.originalIcon = originalIcon;

  try {
    await navigator.clipboard.writeText(value);

    // Replace copy icon with checkmark
    button.innerHTML = '<span aria-hidden="true">✓</span>';

    button.classList.add('copied');
    button.setAttribute('aria-label', 'Company number copied');
    button.title = 'Copied';

    // Restore original icon after 1.3 seconds
    window.clearTimeout(button.copyResetTimer);

    button.copyResetTimer = window.setTimeout(() => {
      button.innerHTML = originalIcon;
      button.classList.remove('copied');
      button.setAttribute('aria-label', 'Copy company number');
      button.title = 'Copy company number';

      delete button.dataset.originalIcon;
      delete button.copyResetTimer;
    }, 1300);

  } catch (error) {
    button.title = 'Copy not available in this browser';
  }
});
```

### 2. Update `style.css`

Find this existing CSS around line 157:

```css
.copy-button.copied {
  color: var(--green);
  background: var(--green-soft);
}
```

Replace it with:

```css
.copy-button.copied {
  color: #16835d;
  background: var(--green-soft);
  font-size: 18px;
  font-weight: 800;
  line-height: 1;
}

.copy-button.copied span {
  display: block;
  font-size: 18px;
  font-weight: 800;
}
```

### 3. Expected behavior

**Before clicking**  
_(Default)_

COMPANY NO.

U84883GJ2013PLC125071

---

**After clicking**  
_(Copied)_

COMPANY NO.

U84883GJ2013PLC125071

**✓**

_The checkmark appears for 1.3 seconds, then the original copy icon returns._

**You don't need to change `index.html`.** Just save both files and refresh your website.

---

## Human

_Dec 23, 2026, 4:08 PM_

i want to add a dark theme toggle button in the navbar (to the left side of replace csv button ) to change the theme of my website to dark mode and everyting should be changed accordingly, you have my style.css and script.js code, i attached my index.html code:   
<!DOCTYPE html>  
<html lang="en">  
<head>  
  <meta charset="UTF-8" />  
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />  
  <meta name="theme-color" content="#f5f7fb" />  
  <meta name="description" content="Search and explore company records by name, previous name or company number." />  
  <title>Company Finder</title>  
  <link rel="stylesheet" href="style.css" />  
  <script src="script.js" defer></script>  
</head>  
<body>  
  <header class="topbar">  
    <a class="brand" href="#top" aria-label="Company Finder home">  
      <span class="brand-mark" aria-hidden="true">C</span>  
      <span class="brand-name">Company<span>Finder</span></span>  
    </a>  
    <div class="topbar-right">  
      <!-- <span class="local-indicator"><span class="indicator-dot"></span> Local company database</span> -->  
      <label class="upload-button" for="csv-upload" title="Load a different CSV file">  
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M5 15.5v3A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5v-3" /></svg>  
        <span>Replace CSV</span>  
      </label>  
      <input id="csv-upload" class="visually-hidden" type="file" accept=".csv,text/csv" />  
    </div>  
  </header>

  <main id="top" class="page-shell">  
    <section class="hero" aria-labelledby="page-title">  
      <div class="hero-copy">  
        <div class="eyebrow"><span class="eyebrow-line"></span> COMPANY DIRECTORY</div>  
        <h1 id="page-title">Find the right company.<br /><span>Without the guesswork.</span></h1>  
        <p class="hero-description">Search by company name, previous name or company number. Even a small spelling mistake won't get in your way.</p>  
      </div>  
      <aside class="dataset-card" aria-label="Dataset summary">  
        <div class="dataset-icon" aria-hidden="true">  
          <svg viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 18.5zM8 7h8M8 11h8M8 15h5" /></svg>  
        </div>  
        <div>  
          <div class="dataset-number" id="total-companies">—</div>  
          <div class="dataset-label">companies in this dataset</div>  
        </div>  
        <div class="dataset-divider"></div>  
        <div class="dataset-foot"><span class="indicator-dot"></span><span id="dataset-status">Loading company records…</span></div>  
      </aside>  
    </section>

    <section class="search-panel" aria-label="Search and filter companies">  
      <label class="search-label" for="search-input">Search companies</label>  
      <div class="search-box">  
        <svg class="search-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.2 4.2" /></svg>  
        <input id="search-input" type="search" autocomplete="off" spellcheck="false" placeholder="Try a company name, old name or company number…" aria-describedby="search-hint" />  
        <button id="clear-search" class="clear-search" type="button" aria-label="Clear search" hidden>✕</button>  
        <!-- <kbd class="search-shortcut" aria-hidden="true">SEARCH</kbd> -->  
      </div>  
      <p id="search-hint" class="search-hint">Spelling not exact? That's okay — similar matches will be shown too.</p>

      <div class="filter-row">  
        <div class="filter-group">  
          <label for="state-filter">State</label>  
          <div class="select-wrap">  
            <select id="state-filter"><option value="">All states</option></select>  
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5" /></svg>  
          </div>  
        </div>  
        <div class="filter-group">  
          <label for="status-filter">Company status</label>  
          <div class="select-wrap">  
            <select id="status-filter"><option value="">All statuses</option></select>  
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5" /></svg>  
          </div>  
        </div>  
        <button id="reset-filters" class="reset-button" type="button">  
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11a8 8 0 1 1 2.2 5.5M4 5v6h6" /></svg>  
          Reset filters  
        </button>  
      </div>  
    </section>

    <section class="results-section" aria-live="polite" aria-busy="true">  
      <div class="results-heading">  
        <div>  
          <div class="results-title-row">  
            <h2>Company results</h2>  
            <span id="result-count" class="result-count">Loading…</span>  
          </div>  
          <p id="results-summary" class="results-summary">Getting your company directory ready.</p>  
        </div>  
        <div class="results-note"><span class="note-check">✓</span> Search checks current and previous names</div>  
      </div>

      <div id="results-grid" class="results-grid"></div>

      <div id="empty-state" class="empty-state" hidden>  
        <div class="empty-icon" aria-hidden="true">  
          <svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 4 4M8 10.5h5" /></svg>  
        </div>  
        <h3>No companies found</h3>  
        <p id="empty-message">We couldn't find a company matching that search.</p>  
        <div class="try-next">  
          <strong>Things to try next</strong>  
          <ul>  
            <li>Check the spelling, or search with fewer letters.</li>  
            <li>Try an old company name or part of the company number.</li>  
            <li>Clear one or both filters to broaden your results.</li>  
          </ul>  
        </div>  
        <button id="empty-reset" class="primary-button" type="button">Clear search and filters</button>  
      </div>

      <div class="load-more-wrap">  
        <button id="load-more" class="load-more-button" type="button" hidden>Load more companies <span aria-hidden="true">↓</span></button>  
      </div>  
    </section>

    <footer class="page-footer">  
      <span>Company Finder</span>  
      <span>Data is loaded from your CSV file and stays in this browser session.</span>  
    </footer>  
  </main>

  <noscript><div class="noscript-message">Please enable JavaScript to use Company Finder.</div></noscript>  
</body>  
</html>

tell me step by step to do this,

---

## Assistant

_Dec 23, 2026, 4:08 PM_

We'll add a **Dark / Light Theme Toggle** to your existing Company Finder website without changing its search, filtering, CSV upload, or company card functionality.

The toggle will appear immediately to the left of **Replace CSV** in the navbar.

**Light mode**  
_(Default)_

**C**

**Company Finder**

↑ Replace CSV

Find the right company.

Search and explore company records.

**Dark mode**  
_(After clicking toggle)_

**C**

**Company Finder**

↑ Replace CSV

Find the right company.

Search and explore company records.

We'll implement this in three files: `index.html`, `style.css`, and `script.js`.

## Step 1. Update `index.html`

Find this section in your navbar:

```html
<div class="topbar-right">
  <!-- <span class="local-indicator"><span class="indicator-dot"></span> Local company database</span> -->
  <label class="upload-button" for="csv-upload" title="Load a different CSV file">
```

Add the following button **immediately before the Replace CSV label**:

```html
<button
  id="theme-toggle"
  class="theme-toggle"
  type="button"
  aria-label="Switch to dark mode"
  aria-pressed="false"
  title="Switch to dark mode"
>
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8a8.5 8.5 0 1 0 11.6 11.6Z" />
  </svg>
</button>
```

Your updated navbar should now look like this:

```html
<div class="topbar-right">

  <button
    id="theme-toggle"
    class="theme-toggle"
    type="button"
    aria-label="Switch to dark mode"
    aria-pressed="false"
    title="Switch to dark mode"
  >
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8a8.5 8.5 0 1 0 11.6 11.6Z" />
    </svg>
  </button>

  <label class="upload-button" for="csv-upload" title="Load a different CSV file">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M5 15.5v3A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5v-3" />
    </svg>
    <span>Replace CSV</span>
  </label>

  <input id="csv-upload" class="visually-hidden" type="file" accept=".csv,text/csv" />

</div>
```

## Step 2. Update `style.css`

We'll add two sets of CSS.

### A. Styling for the toggle button

Find this existing line around line 61:

```css
.topbar-right { display: flex; align-items: center; gap: 22px; }
```

Immediately below it, add:

```css
/* Dark / Light theme toggle button */
.theme-toggle {
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  border: 1px solid var(--line);
  border-radius: 10px;
  color: #34405a;
  background: #ffffff;
  cursor: pointer;
  transition: all 0.18s ease;
}

.theme-toggle svg {
  width: 19px;
  height: 19px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.theme-toggle:hover {
  border-color: #c4ccef;
  background: #f0f3ff;
  color: var(--accent);
}
```

### B. Add the complete dark theme

Go to the **very bottom of your `style.css`**, after your existing `@media (max-width: 390px)` section.

Paste this entire block:

```css
/* =========================================
   DARK THEME
========================================= */

html[data-theme="dark"] {
  color-scheme: dark;

  --page: #0d1728;
  --surface: #151f32;
  --surface-soft: #1b2940;

  --ink: #e8edf7;
  --muted: #a5b2c8;
  --muted-light: #8997af;

  --line: #2b3850;

  --accent: #9baaff;
  --accent-dark: #8496ff;
  --accent-soft: #29365b;

  --green: #55d6a1;
  --green-soft: #183b31;

  --amber: #f2bd70;
  --amber-soft: #3d2f1d;

  --red: #ff9292;
  --red-soft: #40272b;

  --violet: #c1a3ff;
  --violet-soft: #352c4a;

  --shadow: 0 12px 36px rgba(0, 0, 0, .22);
}

/* Main page */
html[data-theme="dark"] body {
  background: var(--page);
  color: var(--ink);
}

/* Navbar */
html[data-theme="dark"] .topbar {
  border-bottom-color: var(--line);
  background: rgba(17, 26, 43, .95);
}

/* Theme toggle and CSV button */
html[data-theme="dark"] .theme-toggle,
html[data-theme="dark"] .upload-button {
  border-color: var(--line);
  color: var(--ink);
  background: var(--surface-soft);
}

html[data-theme="dark"] .theme-toggle:hover,
html[data-theme="dark"] .upload-button:hover {
  border-color: #52658a;
  background: #263653;
  color: var(--accent);
}

/* Logo */
html[data-theme="dark"] .brand-mark {
  background: #5269d5;
  box-shadow: 0 5px 12px rgba(66, 89, 215, .25);
}

/* Dataset card */
html[data-theme="dark"] .dataset-card {
  border-color: var(--line);
}

html[data-theme="dark"] .dataset-foot {
  color: var(--muted);
}

/* Search panel */
html[data-theme="dark"] .search-panel {
  border-color: var(--line);
}

html[data-theme="dark"] .search-label {
  color: var(--ink);
}

html[data-theme="dark"] .search-box {
  border-color: #35435b;
  background: #111c30;
}

html[data-theme="dark"] .search-box:focus-within {
  border-color: var(--accent);
  background: var(--surface);
  box-shadow: 0 0 0 4px rgba(155, 170, 255, .12);
}

html[data-theme="dark"] .search-icon {
  stroke: #a1afc8;
}

html[data-theme="dark"] .search-box input {
  color: var(--ink);
}

html[data-theme="dark"] .search-box input::placeholder {
  color: #8290a8;
}

html[data-theme="dark"] .clear-search {
  color: #c0cadb;
  background: #2a3650;
}

html[data-theme="dark"] .clear-search:hover {
  color: var(--accent);
  background: var(--accent-soft);
}

html[data-theme="dark"] .search-shortcut {
  border-color: var(--line);
  color: var(--muted);
  background: var(--surface-soft);
}

/* Filters */
html[data-theme="dark"] .filter-group label {
  color: #aab6ca;
}

html[data-theme="dark"] .select-wrap select {
  border-color: #35435b;
  color: var(--ink);
  background: #111c30;
}

html[data-theme="dark"] .select-wrap select:focus {
  border-color: var(--accent);
}

html[data-theme="dark"] .select-wrap svg {
  stroke: #a1afc8;
}

html[data-theme="dark"] .reset-button {
  color: #aab6ca;
}

html[data-theme="dark"] .reset-button:hover {
  color: var(--accent);
  background: var(--accent-soft);
}

/* Results heading */
html[data-theme="dark"] .results-note {
  color: #aab6ca;
}

/* Company cards */
html[data-theme="dark"] .company-card {
  border-color: var(--line);
  box-shadow: 0 5px 18px rgba(0, 0, 0, .12);
}

html[data-theme="dark"] .company-card:hover {
  border-color: #4d5e85;
  box-shadow: 0 11px 26px rgba(0, 0, 0, .25);
}

html[data-theme="dark"] .company-name {
  color: var(--ink);
}

/* Status badges */
html[data-theme="dark"] .status-other {
  color: #c2ccdc;
  background: #2b364a;
}

/* Previous company name */
html[data-theme="dark"] .old-name {
  color: #c4a5d9;
}

html[data-theme="dark"] .old-name strong {
  color: #d3b7e6;
}

/* Company number */
html[data-theme="dark"] .company-number-row {
  background: #1d2940;
}

html[data-theme="dark"] .company-number-label {
  color: #91a0ba;
}

html[data-theme="dark"] .company-number {
  color: #d1d9e8;
}

/* Copy button */
html[data-theme="dark"] .copy-button {
  color: #9baac1;
}

html[data-theme="dark"] .copy-button:hover {
  color: var(--accent);
  background: #293756;
}

/* Company details */
html[data-theme="dark"] .detail-label {
  color: #93a2bb;
}

html[data-theme="dark"] .detail-value {
  color: #d0d9e9;
}

/* Empty search results */
html[data-theme="dark"] .empty-state {
  border-color: #34435d;
  background: rgba(21, 31, 50, .75);
}

html[data-theme="dark"] .empty-icon {
  color: #a9b6cc;
  background: #26334b;
}

html[data-theme="dark"] .try-next {
  background: #1e2a40;
}

html[data-theme="dark"] .try-next strong {
  color: #d2dced;
}

html[data-theme="dark"] .try-next ul {
  color: #a8b4c8;
}

/* Buttons */
html[data-theme="dark"] .primary-button {
  background: #5269d5;
  color: #ffffff;
}

html[data-theme="dark"] .primary-button:hover {
  background: #4359bd;
}

html[data-theme="dark"] .load-more-button {
  border-color: #35435b;
  color: #d0d9e9;
  background: #172338;
}

html[data-theme="dark"] .load-more-button:hover {
  border-color: #52658a;
  color: var(--accent);
  background: #1f2d47;
}

/* Footer */
html[data-theme="dark"] .page-footer {
  color: #8290a8;
}

html[data-theme="dark"] .page-footer span:first-child {
  color: #b0bdd1;
}

/* No JavaScript warning */
html[data-theme="dark"] .noscript-message {
  color: #ffaaaa;
  background: #40272b;
}

/* Mobile navbar adjustments */
@media (max-width: 390px) {
  .theme-toggle {
    width: 34px;
    height: 34px;
  }

  .theme-toggle svg {
    width: 17px;
    height: 17px;
  }

  .topbar-right {
    gap: 8px;
  }
}
```

This block handles your page background, navbar, search box, filters, dropdowns, company cards, company status badges, copy buttons, empty state, and footer.

You don't need to rewrite your existing light-theme CSS. The new styles only apply when dark mode is enabled.

## Step 3. Update `script.js`

This is the most important part. JavaScript will handle switching themes, changing the icon, and remembering the user's preference.

### A. Add theme elements

At the beginning of `script.js`, find your existing `elements` object.

You currently have:

```javascript
upload: document.getElementById('csv-upload'),
total: document.getElementById('total-companies'),
```

Replace those two lines with:

```javascript
upload: document.getElementById('csv-upload'),
themeToggle: document.getElementById('theme-toggle'),
themeColorMeta: document.querySelector('meta[name="theme-color"]'),
total: document.getElementById('total-companies'),
```

### B. Add theme functions

Find these existing lines near the beginning:

```javascript
let companies = [];
let visibleLimit = PAGE_SIZE;
let sourceName = 'companies.csv';
let searchTimer = null;
```

Immediately below them, add:

```javascript
// =========================================
// DARK / LIGHT THEME
// =========================================

const THEME_STORAGE_KEY = 'company-finder-theme';

// Get previously saved theme
function getSavedTheme() {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === 'dark'
      ? 'dark'
      : 'light';
  } catch (error) {
    return 'light';
  }
}

// Apply selected theme
function applyTheme(theme) {
  const isDark = theme === 'dark';

  // Set theme on the HTML element
  document.documentElement.dataset.theme = isDark
    ? 'dark'
    : 'light';

  // Change button icon
  if (isDark) {
    // Sun icon (shown in dark mode)
    elements.themeToggle.innerHTML = `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4"/>
        <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>
      </svg>
    `;
  } else {
    // Moon icon (shown in light mode)
    elements.themeToggle.innerHTML = `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8a8.5 8.5 0 1 0 11.6 11.6Z"/>
      </svg>
    `;
  }

  // Update accessibility attributes
  elements.themeToggle.setAttribute(
    'aria-label',
    isDark ? 'Switch to light mode' : 'Switch to dark mode'
  );

  elements.themeToggle.setAttribute(
    'aria-pressed',
    String(isDark)
  );

  elements.themeToggle.title = isDark
    ? 'Switch to light mode'
    : 'Switch to dark mode';

  // Update browser address bar theme color
  if (elements.themeColorMeta) {
    elements.themeColorMeta.content = isDark
      ? '#0d1728'
      : '#f5f7fb';
  }

  // Remember selected theme
  try {
    localStorage.setItem(
      THEME_STORAGE_KEY,
      isDark ? 'dark' : 'light'
    );
  } catch (error) {
    // Theme still works even if storage is unavailable
  }
}
```

### C. Add the toggle click event

Now scroll towards the bottom of `script.js`.

Find your existing CSV upload event listener:

```javascript
elements.upload.addEventListener('change', async event => {
```

Keep that entire event listener unchanged.

Immediately **after the CSV upload event listener**, but before `loadDefaultCSV();`, add:

```javascript
// Theme toggle click event
elements.themeToggle.addEventListener('click', () => {
  const currentTheme = document.documentElement.dataset.theme;

  const newTheme = currentTheme === 'dark'
    ? 'light'
    : 'dark';

  applyTheme(newTheme);
});

// Apply previously saved theme when website loads
applyTheme(getSavedTheme());
```

Your last few lines should now look like this:

```javascript
elements.upload.addEventListener('change', async event => {
  // Your existing CSV upload code remains unchanged
});

// Theme toggle click event
elements.themeToggle.addEventListener('click', () => {
  const currentTheme = document.documentElement.dataset.theme;

  const newTheme = currentTheme === 'dark'
    ? 'light'
    : 'dark';

  applyTheme(newTheme);
});

// Apply previously saved theme
applyTheme(getSavedTheme());

// Load company records
loadDefaultCSV();
```

Do not remove your existing CSV upload functionality. The comment above represents your existing event listener; keep its original code.

---

## Step 4. Test your website

Save all three files using `Ctrl + S` and refresh your browser.

Test these things:

| Test | Expected result |  
|---|---|  
| Click moon icon | Website changes to dark mode |  
| Click sun icon | Website returns to light mode |  
| Refresh browser | Previously selected theme remains |  
| Search companies | Search works in both themes |  
| Apply filters | Dropdowns and filters remain functional |  
| Copy company number | Copy button works in both themes |  
| Replace CSV | CSV upload works in both themes |  
| Open on phone | Navbar and theme toggle remain responsive |

## Step 5. Final navbar behavior

**Interactive theme preview**  
_(Light mode)_

**C**

**Company Finder**

↑ Replace CSV

**Company results**

Search and explore company records.

COMPANY NO. &nbsp; U84883GJ2013PLC125071

_Preview of the navbar and company card in both themes. Use the toggle to switch the preview._

**Important:** Your chosen theme will be stored in `localStorage`, so users won't have to select dark mode every time they open the website in the same browser.

You don't need to install any additional dependencies, libraries, or frameworks. Your existing HTML, CSS and JavaScript setup is sufficient.

---

## Human

_Dec 23, 2026, 4:38 PM_

currently the navbar is not sticky, i want sticky navbar

---

## Assistant

_Dec 23, 2026, 4:38 PM_

You only need to make a small change in **`style.css`**. No HTML or JavaScript changes are required.

### Step 1. Find your existing `.topbar` CSS

Currently, it looks like this (around line 44):

```css
.topbar {
  height: 76px;
  padding: 0 max(28px, calc((100vw - 1180px) / 2));
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #e9edf4;
  background: rgba(255, 255, 255, .88);
}
```

### Step 2. Replace it with this

```css
.topbar {
  position: sticky;
  top: 0;
  z-index: 1000;

  height: 76px;
  padding: 0 max(28px, calc((100vw - 1180px) / 2));

  display: flex;
  align-items: center;
  justify-content: space-between;

  border-bottom: 1px solid #e9edf4;
  background: rgba(255, 255, 255, .88);

  /* Smooth glass effect */
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}
```

### Step 3. Test it

1. Save `style.css`.  
2. Refresh your website.  
3. Scroll down through the company results.

_(Expected behavior)_

- Navbar stays at the top while scrolling.  
- Company cards scroll underneath it.  
- Theme toggle continues working.  
- Replace CSV remains accessible.  
- Works on both desktop and mobile.  
- Light and dark themes remain supported.

**Note:** Your existing dark theme background and mobile navbar styles will continue working. No other CSS changes are necessary.

---

## Human

_Dec 23, 2026, 4:47 PM_

![image.webp](data:image/webp;base64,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)

the dataset card is displaying perfectly on desktop, but it is not displaying properly in the mobile view

---

## Assistant

_Dec 23, 2026, 4:47 PM_

I can see the issue in your screenshot. The dataset card is taking up too much vertical space on mobile, causing the icon and loading status to appear far apart.

**The likely cause is your desktop CSS:**

```css
.dataset-card {
  width: 247px;
  flex: 0 0 247px;
  ...
}
```

The `flex: 0 0 247px` gives the card a fixed flex-basis. When the mobile layout changes to a vertical flex direction, this creates unnecessary height.

## Step 1. Find your mobile CSS

Inside:

```css
@media (max-width: 760px) {
```

Find the existing `.dataset-card` rule:

```css
.dataset-card {
  width: 100%;
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  column-gap: 12px;
  padding: 13px 15px;
}
```

## Step 2. Replace it with this

```css
.dataset-card {
  width: 100%;
  flex: 0 0 auto;
  min-height: auto;

  display: grid;
  grid-template-columns: 34px minmax(0, 1fr);
  grid-template-rows: auto auto;

  align-items: center;
  column-gap: 12px;
  row-gap: 4px;

  padding: 13px 15px;
}

.dataset-icon {
  grid-column: 1;
  grid-row: 1 / 3;
  margin: 0;
}

.dataset-card > div:nth-child(2) {
  grid-column: 2;
  grid-row: 1;
}

.dataset-divider {
  display: none;
}

.dataset-foot {
  grid-column: 2;
  grid-row: 2;
  margin-top: 0;
}
```

Keep your other mobile CSS unchanged.

## Step 3. Expected mobile layout

**600**

companies in this dataset

Loaded from companies.csv

This will make the dataset card compact, with the icon on the left and the company count and loading status neatly aligned on the right.

**No changes to HTML or JavaScript are required.** It will also work in both light and dark themes.

---

## Human

_Dec 23, 2026, 5:17 PM_

![image.webp](data:image/webp;base64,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)

replace the existing simple footer with a professional, well-designed footer that includes all essential links, navigation buttons, social media icons, contact information, and relevant website details, ensure the footer is fully responsive and looks good on both desktop and mobile devices.

---

## Assistant

_Dec 23, 2026, 5:17 PM_

Let's replace your current footer with a modern, professional footer that matches the Company Finder design. I'll use a four-section layout on desktop and a compact, stacked layout on mobile.

The new footer will include\:

- Company Finder branding and a short description.  
- Quick navigation links.  
- Search and filter shortcuts.  
- GitHub and LinkedIn social icons.  
- Contact email link.  
- CSV data information and copyright year.  
- A Back to Top link.

We'll also make sure it supports both your existing light and dark themes.

## Step 1. Replace the footer in `index.html`

Find and remove your existing footer\:

```html
<footer class="page-footer">
  <span>Company Finder</span>
  <span>Data is loaded from your CSV file and stays in this browser session.</span>
</footer>
```

Now, find the closing `</main>` tag and insert the following footer **immediately after it**, before your `<noscript>` section.

```html

<footer class="site-footer" id="site-footer">
  <div class="footer-inner">

    <div class="footer-grid">

      <!-- Brand Section -->
      <div class="footer-brand">
        <a href="#top" class="footer-logo">
          <span class="footer-logo-mark">C</span>
          <span class="footer-logo-name">Company<span>Finder</span></span>
        </a>

        <p class="footer-description">
          Find the right company without the guesswork.
          Search company records using current names, previous
          names or company numbers with ease.
        </p>

        <!-- Social Media Links -->
        <div class="footer-socials">
          <a
            href="https://github.com/prateek4576"
            class="footer-social-link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 19c-4.3 1.3-4.3-2.2-6-2.5m12 5v-3.5c0-1 .1-1.5-.5-2.1 3.3-.4 6.8-1.6 6.8-7.2a5.6 5.6 0 0 0-1.5-3.9 5.2 5.2 0 0 0-.1-3.8s-1.2-.4-4 1.5a13.7 13.7 0 0 0-7.3 0C5.6 1.6 4.4 2 4.4 2a5.2 5.2 0 0 0-.1 3.8 5.6 5.6 0 0 0-1.5 3.9c0 5.6 3.5 6.8 6.8 7.2-.5.5-.6 1.1-.5 2.1V21"/>
            </svg>
          </a>

          <a
            href="https://www.linkedin.com/in/prateek-jangir-software-developer/"
            class="footer-social-link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z"/>
              <rect x="2" y="9" width="4" height="12"/>
              <circle cx="4" cy="4" r="2"/>
            </svg>
          </a>

        </div>
      </div>

      <!-- Quick Links -->
      <div class="footer-column">
        <h3>Quick Links</h3>

        <a href="#top">Home</a>
        <a href="#search-input">Search Companies</a>
        <a href="#results-grid">Company Results</a>
        <a href="#site-footer">About</a>
      </div>

      <!-- Search Tools -->
      <div class="footer-column">
        <h3>Explore Directory</h3>

        <a href="#search-input">Search by Company Name</a>
        <a href="#search-input">Search by Old Name</a>
        <a href="#search-input">Search by Company Number</a>
        <a href="#state-filter">Filter by State</a>
        <a href="#status-filter">Filter by Status</a>

        <label class="footer-link" for="csv-upload">
          Replace CSV
        </label>
      </div>

      <!-- Contact and Data -->
      <div class="footer-column footer-contact">
        <h3>Contact & Information</h3>

        <p>
          Have questions or suggestions? Feel free to get in touch.
        </p>

        <a href="mailto:YOUR_EMAIL@example.com" class="footer-email">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2"/>
            <path d="m3 7 9 6 9-6"/>
          </svg>
          YOUR_EMAIL@example.com
        </a>

        <div class="footer-data-info">
          <span class="footer-data-dot"></span>
          <span>
            Company data is loaded from your selected CSV
            and stays in this browser session.
          </span>
        </div>
      </div>

    </div>

    <!-- Bottom Footer -->
    <div class="footer-bottom">

      <p class="footer-copyright">
        © <span id="footer-year">2026</span> Company Finder.
        All rights reserved.
      </p>

      <p class="footer-bottom-note">
        Built for easier company discovery.
      </p>

      <a href="#top" class="footer-back-top">
        Back to top

        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 19V5m-7 7 7-7 7 7"/>
        </svg>
      </a>

    </div>

  </div>
</footer>
```

**Important\:** I've used your existing GitHub and LinkedIn profile links. Replace `YOUR_EMAIL@example.com` with your actual contact email address. You can also change the social URLs to project-specific accounts.

## Step 2. Add footer styling in `style.css`

Go to the very bottom of your existing `style.css`, after your dark theme and responsive CSS.

Paste this complete block\:

```css

/* =========================================
   PROFESSIONAL FOOTER
========================================= */

.site-footer {
  width: 100%;
  margin-top: 55px;
  border-top: 1px solid #e5e9f1;
  background: #eef2f9;
  color: #65718a;
}

.footer-inner {
  width: min(1180px, calc(100% - 56px));
  margin: 0 auto;
  padding: 48px 0 20px;
}

/* Footer columns */

.footer-grid {
  display: grid;
  grid-template-columns: 1.5fr 0.85fr 1.2fr 1.25fr;
  gap: 38px;
}

/* Brand */

.footer-logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: var(--ink);
}

.footer-logo-mark {
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border-radius: 10px;
  background: #4259d7;
  color: #ffffff;
  font-family: 'Manrope', sans-serif;
  font-size: 20px;
  font-weight: 800;
}

.footer-logo-name {
  font-family: 'Manrope', sans-serif;
  font-size: 17px;
  font-weight: 800;
  letter-spacing: -0.6px;
}

.footer-logo-name span {
  color: var(--accent);
}

.footer-description {
  max-width: 285px;
  margin: 17px 0 19px;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.8;
}

/* Social icons */

.footer-socials {
  display: flex;
  align-items: center;
  gap: 10px;
}

.footer-social-link {
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border: 1px solid #dce2ed;
  border-radius: 9px;
  background: #ffffff;
  color: #65718a;
  transition: all 0.2s ease;
}

.footer-social-link svg {
  width: 17px;
  height: 17px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.footer-social-link:hover {
  border-color: #4259d7;
  background: #eef1ff;
  color: #4259d7;
  transform: translateY(-2px);
}

/* Footer navigation columns */

.footer-column {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

.footer-column h3 {
  margin: 0 0 7px;
  color: var(--ink);
  font-family: 'Manrope', sans-serif;
  font-size: 13px;
  font-weight: 800;
}

.footer-column > a,
.footer-link {
  color: var(--muted);
  font-size: 12px;
  font-weight: 500;
  line-height: 1.5;
  text-decoration: none;
  cursor: pointer;
  transition: color 0.18s ease;
}

.footer-column > a:hover,
.footer-link:hover {
  color: var(--accent);
}

/* Contact */

.footer-column > p {
  margin: 0;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.7;
}

.footer-column .footer-email {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  overflow-wrap: anywhere;
  color: var(--accent);
  font-size: 12px;
  font-weight: 700;
}

.footer-email svg {
  width: 16px;
  height: 16px;
  flex: 0 0 auto;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* Dataset information */

.footer-data-info {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  margin-top: 4px;
  padding: 11px;
  border: 1px solid var(--line);
  border-radius: 9px;
  background: var(--surface);
  color: var(--muted);
  font-size: 10px;
  line-height: 1.6;
}

.footer-data-dot {
  width: 7px;
  height: 7px;
  flex: 0 0 auto;
  margin-top: 5px;
  border-radius: 50%;
  background: #1eaa75;
}

/* Footer bottom */

.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 15px;
  margin-top: 42px;
  padding-top: 19px;
  border-top: 1px solid #dfe4ee;
}

.footer-bottom p {
  margin: 0;
  color: var(--muted-light);
  font-size: 11px;
}

.footer-copyright {
  font-weight: 600;
}

.footer-back-top {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--accent);
  font-size: 11px;
  font-weight: 700;
  text-decoration: none;
  transition: gap 0.18s ease;
}

.footer-back-top:hover {
  gap: 11px;
}

.footer-back-top svg {
  width: 15px;
  height: 15px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* =========================================
   DARK THEME FOOTER
========================================= */

html[data-theme="dark"] .site-footer {
  border-top-color: var(--line);
  background: #101b2d;
  color: #a5b2c8;
}

html[data-theme="dark"] .footer-logo {
  color: var(--ink);
}

html[data-theme="dark"] .footer-logo-mark {
  background: #5269d5;
}

html[data-theme="dark"] .footer-social-link {
  border-color: var(--line);
  background: #1b2940;
  color: #a5b2c8;
}

html[data-theme="dark"] .footer-social-link:hover {
  border-color: #6578cf;
  background: #29365b;
  color: #b4c0ff;
}

html[data-theme="dark"] .footer-column h3 {
  color: var(--ink);
}

html[data-theme="dark"] .footer-data-info {
  border-color: var(--line);
  background: #172338;
  color: #a5b2c8;
}

html[data-theme="dark"] .footer-bottom {
  border-top-color: var(--line);
}

/* =========================================
   RESPONSIVE FOOTER
========================================= */

/* Tablets */

@media (max-width: 900px) {
  .footer-grid {
    grid-template-columns: 1.3fr 1fr;
    gap: 35px 28px;
  }

  .footer-brand {
    grid-column: 1 / -1;
  }

  .footer-description {
    max-width: 420px;
  }
}

/* Mobile */

@media (max-width: 760px) {
  .site-footer {
    margin-top: 38px;
  }

  .footer-inner {
    width: min(100% - 36px, 620px);
    padding: 36px 0 18px;
  }

  .footer-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 30px 20px;
  }

  .footer-brand {
    grid-column: 1 / -1;
  }

  .footer-description {
    max-width: 380px;
  }

  .footer-bottom {
    align-items: flex-start;
    flex-direction: column;
    gap: 12px;
    margin-top: 30px;
  }

  .footer-bottom-note {
    max-width: 100%;
  }
}

/* Small phones */

@media (max-width: 390px) {
  .footer-inner {
    width: calc(100% - 28px);
  }

  .footer-grid {
    gap: 27px 14px;
  }

  .footer-column h3 {
    font-size: 12px;
  }

  .footer-column > a,
  .footer-link {
    font-size: 11px;
    overflow-wrap: anywhere;
  }

  .footer-description {
    font-size: 12px;
  }

  .footer-bottom p {
    font-size: 10px;
  }
}
```

This styling automatically adapts the footer to your existing theme variables and the `data-theme="dark"` attribute.

## Step 3. Update `script.js` for dynamic copyright year

Since we are adding a copyright year, it's better to update it automatically instead of manually changing it every year.

Find the bottom of your `script.js`, where you previously added\:

```javascript
// Apply previously saved theme
applyTheme(getSavedTheme());

// Load company records
loadDefaultCSV();
```

Change it to\:

```javascript
// Apply previously saved theme
applyTheme(getSavedTheme());

// Automatically update copyright year
const footerYear = document.getElementById('footer-year');

if (footerYear) {
  footerYear.textContent = new Date().getFullYear();
}

// Load company records
loadDefaultCSV();
```

That's the only JavaScript change required. Your CSV upload and search functionality remain untouched.

## Step 4. Expected responsive layout

## C

**CompanyFinder**

Find the right company without the guesswork. Search company records with ease.

---

**Quick Links**

Home

Search Companies

Company Results

**Explore Directory**

Search by Name

Filter by State

Filter by Status

**Contact**

Email us

**Information**

CSV data information

---

© 2026 Company Finder. All rights reserved.

Illustrative mobile layout

On desktop, the four sections will appear side by side. On mobile, the brand section will occupy the full width, while navigation and information sections will use two columns.

## Step 5. Final checks

After saving all three files, refresh your browser and verify\:

| Feature | Expected behavior |  
|--------|--------|  
| Footer navigation | Links scroll to the correct sections |  
| Replace CSV | Opens the CSV file picker |  
| GitHub / LinkedIn | Opens the corresponding profiles |  
| Email | Opens the default email application |  
| Dark theme | All footer elements change appropriately |  
| Mobile | Footer sections stack neatly |  
| Copyright | Year updates automatically |  
| Back to top | Returns to the top of the page |

**One design recommendation\:** Keep the footer background slightly different from the main page background, as in the CSS above. This creates a clear visual separation between company results and the footer without making the design look too heavy.

No additional dependencies or installations are needed.

---

## Human

_Dec 23, 2026, 5:24 PM_

![image.webp](data:image/webp;base64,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)

the footer is not occupying the full width of the screen in desktop view, fix its width so that it spans the entire viewport from left to right, with proper alignment and spacing

---

## Assistant

_Dec 23, 2026, 5:24 PM_

The issue is that your footer is being constrained by a parent container instead of spanning the entire viewport. We can fix this while keeping the footer content neatly centered.

You only need to update **`style.css`**.

### Step 1. Find `.site-footer`

Find your existing CSS:

```css
.site-footer {
  width: 100%;
  margin-top: 55px;
  border-top: 1px solid #e5e9f1;
  background: #eef2f9;
  color: #65718a;
}
```

Replace it with:

```css
/* Full-width footer */
.site-footer {
  position: relative;
  left: 50%;
  transform: translateX(-50%);

  width: 100vw;
  max-width: none;
  box-sizing: border-box;

  margin-top: 55px;
  border-top: 1px solid #e5e9f1;
  background: #eef2f9;
  color: #65718a;
}
```

### Step 2. Update `.footer-inner`

Keep the footer content centered with consistent spacing.

Replace your existing `.footer-inner` with:

```css
.footer-inner {
  width: min(1180px, calc(100% - 56px));
  max-width: 1180px;
  margin-left: auto;
  margin-right: auto;
  padding: 48px 0 20px;
  box-sizing: border-box;
}
```

### Step 3. Check your HTML placement

Make sure your footer is outside the `<main>` element:

```html
</main>

<!-- Footer should be outside main -->
<footer class="site-footer" id="site-footer">
  <!-- Your existing footer content -->
</footer>

<noscript>
  <div class="noscript-message">
    Please enable JavaScript to use Company Finder.
  </div>
</noscript>
```

### Expected result

_Full viewport width_

**Company Finder**

Quick Links

Contact

---

© 2026 Company Finder

Back to top ↑

_Background extends from the left edge to the right edge of the screen._

**Important:** Your existing four-column desktop layout, two-column mobile layout, dark theme, and footer links will remain unchanged. Only the footer's outer width and positioning will change.

---

## Human

_Dec 23, 2026, 5:36 PM_

when I click on search by company name, old name, etc in the footer, the page does not scroll up far enough, fix the scrolling behavior so that clicking either option smoothly scrolls the page all the way to the top of the respective search section, ensuring the section heading and input field are fully visible

---

## Assistant

_Dec 23, 2026, 5:36 PM_

The issue is that your footer links currently target `#search-input`, which scrolls directly to the input instead of the top of the search panel. Also, your sticky navbar can cover part of the target section.

We'll fix this using **anchor positioning with `scroll-margin-top`**. Your existing smooth scrolling will continue working.

## Step 1. Update `index.html`

Find your search section:

```html
<section class="search-panel" aria-label="Search and filter companies">
```

Change it to:

```html
<section
  id="search-section"
  class="search-panel"
  aria-label="Search and filter companies"
>
```

## Step 2. Update footer links

In your footer, replace the existing search-related links with these:

```html
<!-- Quick Links -->
<div class="footer-column">
  <h3>Quick Links</h3>

  <a href="#top">Home</a>
  <a href="#search-section">Search Companies</a>
  <a href="#results-grid">Company Results</a>
  <a href="#site-footer">About</a>
</div>

<!-- Search Tools -->
<div class="footer-column">
  <h3>Explore Directory</h3>

  <a href="#search-section">Search by Company Name</a>
  <a href="#search-section">Search by Old Name</a>
  <a href="#search-section">Search by Company Number</a>
  <a href="#search-section">Filter by State</a>
  <a href="#search-section">Filter by Status</a>

  <label class="footer-link" for="csv-upload">
    Replace CSV
  </label>
</div>
```

All search and filter links will now target the beginning of the same search panel.

## Step 3. Update `style.css`

You already have:

```css
html {
  scroll-behavior: smooth;
}
```

Keep it unchanged.

Now add this CSS at the very bottom of your stylesheet:

```css
/* =========================================
   FOOTER ANCHOR SCROLL FIX
========================================= */

#search-section {
  scroll-margin-top: 95px;
}

/* Mobile adjustment */
@media (max-width: 760px) {
  #search-section {
    scroll-margin-top: 82px;
  }
}
```

The extra offset accounts for your sticky navbar and leaves some breathing room above the search panel.

## Step 4. Expected behavior

When someone clicks any of these footer links:

- Search by Company Name  
- Search by Old Name  
- Search by Company Number  
- Filter by State  
- Filter by Status

The page will smoothly scroll to:

**CompanyFinder**

Navbar stays sticky

Search companies

Try a company name, old name or company number…

Spelling not exact? That's okay — similar matches will be shown too.

State and Company Status filters appear below.

_Illustration of the desired scroll position: navbar remains visible, while the complete search heading and input are visible underneath._

**No JavaScript changes are required.** This works with your existing smooth scrolling, sticky navbar, mobile layout and both colour themes.

---

## Human

_Dec 23, 2026, 5:46 PM_

currently, the search results are displayed automatically as the user types.  I want to change this behavior to click-to-search functionality, please make the following changes:

add a clearly visible search button inside or next to the search input field.  
display results only when the user clicks the Search button or presses Enter. Do not show results while typing.  
if the input is empty, display a user-friendly message such as "Please enter a company name to search.  
if no matching company is found, display "No matching company found. Please check the spelling and try again."  
handle excessively long input safely by setting a reasonable character limit (150 characters) and displaying an appropriate validation message.  
provide an option to clear the input and reset the search results.  
Keep the existing design, styling, dark mode, and responsive layout consistent.  
(i have attached my current codes), tell step by step to do this

**File: `Pasted text(3).txt`**

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#f5f7fb" />
  <meta name="description" content="Search and explore company records by name, previous name or company number." />
  <title>Company Finder</title>
  <link rel="stylesheet" href="style.css" />
  <script src="script.js" defer></script>
</head>
<body>
  <header class="topbar">
    <a class="brand" href="#top" aria-label="Company Finder home">
      <span class="brand-mark" aria-hidden="true">C</span>
      <span class="brand-name">Company<span>Finder</span></span>
    </a>
    <div class="topbar-right">
        <button
  id="theme-toggle"
  class="theme-toggle"
  type="button"
  aria-label="Switch to dark mode"
  aria-pressed="false"
  title="Switch to dark mode"
>
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8a8.5 8.5 0 1 0 11.6 11.6Z" />
  </svg>
</button>
      <!-- <span class="local-indicator"><span class="indicator-dot"></span> Local company database</span> -->
      <label class="upload-button" for="csv-upload" title="Load a different CSV file">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M5 15.5v3A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5v-3" /></svg>
        <span>Replace CSV</span>
      </label>
      <input id="csv-upload" class="visually-hidden" type="file" accept=".csv,text/csv" />
    </div>
  </header>

  <main id="top" class="page-shell">
    <section class="hero" aria-labelledby="page-title">
      <div class="hero-copy">
        <div class="eyebrow"><span class="eyebrow-line"></span> COMPANY DIRECTORY</div>
        <h1 id="page-title">Find the right company.<br /><span>Without the guesswork.</span></h1>
        <p class="hero-description">Search by company name, previous name or company number. Even a small spelling mistake won't get in your way.</p>
      </div>
      <aside class="dataset-card" aria-label="Dataset summary">
        <div class="dataset-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 18.5zM8 7h8M8 11h8M8 15h5" /></svg>
        </div>
        <div>
          <div class="dataset-number" id="total-companies">—</div>
          <div class="dataset-label">companies in this dataset</div>
        </div>
        <div class="dataset-divider"></div>
        <div class="dataset-foot"><span class="indicator-dot"></span><span id="dataset-status">Loading company records…</span></div>
      </aside>
    </section>

  <section
  id="search-section"
  class="search-panel"
  aria-label="Search and filter companies"
>
      <label class="search-label" for="search-input">Search companies</label>
      <div class="search-box">
        <svg class="search-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.2 4.2" /></svg>
        <input id="search-input" type="search" autocomplete="off" spellcheck="false" placeholder="Try a company name, old name or company number…" aria-describedby="search-hint" />
        <button id="clear-search" class="clear-search" type="button" aria-label="Clear search" hidden>✕</button>
        <!-- <kbd class="search-shortcut" aria-hidden="true">SEARCH</kbd> -->
      </div>
      <p id="search-hint" class="search-hint">Spelling not exact? That's okay — similar matches will be shown too.</p>

      <div class="filter-row">
        <div class="filter-group">
          <label for="state-filter">State</label>
          <div class="select-wrap">
            <select id="state-filter"><option value="">All states</option></select>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5" /></svg>
          </div>
        </div>
        <div class="filter-group">
          <label for="status-filter">Company status</label>
          <div class="select-wrap">
            <select id="status-filter"><option value="">All statuses</option></select>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5" /></svg>
          </div>
        </div>
        <button id="reset-filters" class="reset-button" type="button">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11a8 8 0 1 1 2.2 5.5M4 5v6h6" /></svg>
          Reset filters
        </button>
      </div>
    </section>

    <section class="results-section" aria-live="polite" aria-busy="true">
      <div class="results-heading">
        <div>
          <div class="results-title-row">
            <h2>Company results</h2>
            <span id="result-count" class="result-count">Loading…</span>
          </div>
          <p id="results-summary" class="results-summary">Getting your company directory ready.</p>
        </div>
        <div class="results-note"><span class="note-check">✓</span> Search checks current and previous names</div>
      </div>

      <div id="results-grid" class="results-grid"></div>

      <div id="empty-state" class="empty-state" hidden>
        <div class="empty-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 4 4M8 10.5h5" /></svg>
        </div>
        <h3>No companies found</h3>
        <p id="empty-message">We couldn't find a company matching that search.</p>
        <div class="try-next">
          <strong>Things to try next</strong>
          <ul>
            <li>Check the spelling, or search with fewer letters.</li>
            <li>Try an old company name or part of the company number.</li>
            <li>Clear one or both filters to broaden your results.</li>
          </ul>
        </div>
        <button id="empty-reset" class="primary-button" type="button">Clear search and filters</button>
      </div>

      <div class="load-more-wrap">
        <button id="load-more" class="load-more-button" type="button" hidden>Load more companies <span aria-hidden="true">↓</span></button>
      </div>
    </section>



  </main>

      
<footer class="site-footer" id="site-footer">
  <div class="footer-inner">

    <div class="footer-grid">

      <!-- Brand Section -->
      <div class="footer-brand">
        <a href="#top" class="footer-logo">
          <span class="footer-logo-mark">C</span>
          <span class="footer-logo-name">Company<span>Finder</span></span>
        </a>

        <p class="footer-description">
          Find the right company without the guesswork.
          Search company records using current names, previous
          names or company numbers with ease.
        </p>

        <!-- Social Media Links -->
        <div class="footer-socials">
          <a
            href="https://github.com/prateek4576"
            class="footer-social-link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 19c-4.3 1.3-4.3-2.2-6-2.5m12 5v-3.5c0-1 .1-1.5-.5-2.1 3.3-.4 6.8-1.6 6.8-7.2a5.6 5.6 0 0 0-1.5-3.9 5.2 5.2 0 0 0-.1-3.8s-1.2-.4-4 1.5a13.7 13.7 0 0 0-7.3 0C5.6 1.6 4.4 2 4.4 2a5.2 5.2 0 0 0-.1 3.8 5.6 5.6 0 0 0-1.5 3.9c0 5.6 3.5 6.8 6.8 7.2-.5.5-.6 1.1-.5 2.1V21"/>
            </svg>
          </a>

          <a
            href="https://www.linkedin.com/in/prateek-jangir-software-developer/"
            class="footer-social-link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z"/>
              <rect x="2" y="9" width="4" height="12"/>
              <circle cx="4" cy="4" r="2"/>
            </svg>
          </a>

        </div>
      </div>

      <!-- Quick Links -->
      <!-- Quick Links -->
<div class="footer-column">
  <h3>Quick Links</h3>

  <a href="#top">Home</a>
  <a href="#search-section">Search Companies</a>
  <a href="#results-grid">Company Results</a>
  <a href="#site-footer">About</a>
</div>

<!-- Search Tools -->
<div class="footer-column">
  <h3>Explore Directory</h3>

  <a href="#search-section">Search by Company Name</a>
  <a href="#search-section">Search by Old Name</a>
  <a href="#search-section">Search by Company Number</a>
  <a href="#search-section">Filter by State</a>
  <a href="#search-section">Filter by Status</a>

  <label class="footer-link" for="csv-upload">
    Replace CSV
  </label>
</div>

      <!-- Contact and Data -->
      <div class="footer-column footer-contact">
        <h3>Contact & Information</h3>

        <p>
          Have questions or suggestions? Feel free to get in touch.
        </p>

        <a href="mailto:prateekjangir4576@gmail.com" class="footer-email">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2"/>
            <path d="m3 7 9 6 9-6"/>
          </svg>
          prateekjangir4576@gmail.com
        </a>

        <div class="footer-data-info">
          <span class="footer-data-dot"></span>
          <span>
            Company data is loaded from your selected CSV
            and stays in this browser session.
          </span>
        </div>
      </div>

    </div>

    <!-- Bottom Footer -->
    <div class="footer-bottom">

      <p class="footer-copyright">
        © <span id="footer-year">2026</span> Company Finder.
        All rights reserved.
      </p>

      <p class="footer-bottom-note">
        Built for easier company discovery.
      </p>

      <a href="#top" class="footer-back-top">
        Back to top

        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 19V5m-7 7 7-7 7 7"/>
        </svg>
      </a>

    </div>

  </div>
</footer>

  <noscript><div class="noscript-message">Please enable JavaScript to use Company Finder.</div></noscript>
</body>
</html>

**File: `Pasted text (2)(2).txt`**

@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');

:root {
  --page: #f5f7fb;
  --surface: #ffffff;
  --surface-soft: #f8faff;
  --ink: #172033;
  --muted: #65718a;
  --muted-light: #8d97aa;
  --line: #e6eaf1;
  --accent: #4259d7;
  --accent-dark: #3348bd;
  --accent-soft: #eef1ff;
  --green: #16835d;
  --green-soft: #eaf7f1;
  --amber: #a96512;
  --amber-soft: #fff5e6;
  --red: #b84747;
  --red-soft: #fff0ef;
  --violet: #7654b5;
  --violet-soft: #f3effb;
  --shadow: 0 12px 36px rgba(31, 48, 91, .055);
  --radius: 18px;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  background: var(--page);
  color: var(--ink);
  font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  font-size: 15px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}
button, input, select { font: inherit; }
button, select, label { -webkit-tap-highlight-color: transparent; }
button:focus-visible, input:focus-visible, select:focus-visible, a:focus-visible, .upload-button:focus-within {
  outline: 3px solid rgba(66, 89, 215, .22);
  outline-offset: 2px;
}

.topbar {
  position: sticky;
  top: 0;
  z-index: 1000;

  height: 66px;
  padding: 0 max(28px, calc((100vw - 1180px) / 2));

  display: flex;
  align-items: center;
  justify-content: space-between;

  border-bottom: 1px solid #e9edf4;
  background: rgba(255, 255, 255, .88);

  /* Smooth glass effect */
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}
.brand { display: inline-flex; align-items: center; gap: 11px; text-decoration: none; color: inherit; }
.brand-mark {
  width: 36px; height: 36px; display: grid; place-items: center; border-radius: 11px;
  background: var(--accent); color: #fff; font-family: 'Manrope', sans-serif; font-size: 20px; font-weight: 800;
  box-shadow: 0 5px 12px rgba(66, 89, 215, .22);
}
.brand-name { font-family: 'Manrope', sans-serif; font-size: 17px; letter-spacing: -.65px; font-weight: 800; }
.brand-name span { color: var(--accent); }
.topbar-right { display: flex; align-items: center; gap: 22px; }
/* Dark / Light theme toggle button */
.theme-toggle {
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  border: 1px solid var(--line);
  border-radius: 10px;
  color: #34405a;
  background: #ffffff;
  cursor: pointer;
  transition: all 0.18s ease;
}

.theme-toggle svg {
  width: 19px;
  height: 19px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.theme-toggle:hover {
  border-color: #c4ccef;
  background: #f0f3ff;
  color: var(--accent);
}

.local-indicator { display: flex; align-items: center; gap: 8px; color: var(--muted); font-size: 12px; font-weight: 600; }
.indicator-dot { width: 7px; height: 7px; border-radius: 50%; display: inline-block; background: #1eaa75; box-shadow: 0 0 0 3px rgba(30, 170, 117, .11); flex: 0 0 auto; }
.upload-button {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 9px 13px;
  border: 1px solid var(--line); border-radius: 10px; background: #fff; color: #34405a;
  font-size: 12px; font-weight: 700; cursor: pointer; transition: .18s ease;
}
.upload-button:hover { border-color: #c4ccef; background: #f9faff; color: var(--accent); }
.upload-button svg { width: 15px; height: 15px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.visually-hidden { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }

.page-shell { width: min(1180px, calc(100% - 56px)); margin: 0 auto; }
.hero { display: flex; align-items: center; justify-content: space-between; gap: 36px; padding: 58px 0 38px; }
.hero-copy { max-width: 690px; }
.eyebrow { display: flex; align-items: center; gap: 9px; margin-bottom: 14px; color: var(--accent); font-size: 10px; font-weight: 800; letter-spacing: 1.7px; }
.eyebrow-line { width: 19px; height: 2px; border-radius: 3px; background: var(--accent); }
h1, h2, h3, p { margin-top: 0; }
h1 { margin-bottom: 13px; font-family: 'Manrope', sans-serif; font-size: clamp(34px, 4.2vw, 49px); line-height: 1.13; letter-spacing: -2.3px; font-weight: 800; }
h1 span { color: var(--accent); }
.hero-description { max-width: 610px; margin-bottom: 0; color: var(--muted); font-size: 15px; line-height: 1.75; }
.dataset-card {
  width: 247px; flex: 0 0 247px; padding: 18px 19px 15px; border: 1px solid #e8ebf3; border-radius: 16px;
  background: var(--surface); box-shadow: var(--shadow);
}
.dataset-icon { width: 34px; height: 34px; display: grid; place-items: center; margin-bottom: 11px; border-radius: 10px; background: var(--accent-soft); color: var(--accent); }
.dataset-icon svg { width: 19px; height: 19px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
.dataset-number { font-family: 'Manrope', sans-serif; font-size: 26px; font-weight: 800; line-height: 1.15; letter-spacing: -.8px; }
.dataset-label { margin-top: 3px; color: var(--muted); font-size: 12px; }
.dataset-divider { height: 1px; margin: 14px 0 11px; background: var(--line); }
.dataset-foot { display: flex; align-items: center; gap: 8px; color: #63708a; font-size: 11px; font-weight: 600; }

.search-panel { padding: 23px 25px 20px; border: 1px solid #e6eaf2; border-radius: var(--radius); background: var(--surface); box-shadow: var(--shadow); }
.search-label { display: block; margin-bottom: 9px; color: #29334b; font-size: 15px; font-weight: 700; }
.search-box { min-height: 56px; display: flex; align-items: center; gap: 13px; padding: 0 15px; border: 1.5px solid #dce2ef; border-radius: 12px; background: #fbfcff; transition: .2s ease; }
.search-box:focus-within { border-color: #8290e8; background: #fff; box-shadow: 0 0 0 4px rgba(66, 89, 215, .08); }
.search-icon { width: 20px; height: 20px; flex: 0 0 auto; fill: none; stroke: #78849d; stroke-width: 1.8; stroke-linecap: round; }
.search-box input { width: 100%; min-width: 0; padding: 14px 0; border: 0; outline: 0; color: var(--ink); background: transparent; font-size: 14px; }
.search-box input::placeholder { color: #9aa4b7; }
.search-box input[type="search"]::-webkit-search-cancel-button {
  -webkit-appearance: none;
  appearance: none;
  display: none;
}
.clear-search { width: 27px; height: 27px; flex: 0 0 auto; border: 0; border-radius: 7px; color: #64708a; background: #edf0f6; cursor: pointer; }
.clear-search:hover { color: var(--accent); background: var(--accent-soft); }
.search-shortcut { flex: 0 0 auto; padding: 4px 7px; border: 1px solid #e6eaf2; border-radius: 6px; color: #96a0b3; background: #fff; font-size: 9px; letter-spacing: .7px; }
.search-hint { margin: 8px 0 18px 2px; color: var(--muted-light); font-size: 13px; }
.filter-row { display: flex; align-items: flex-end; gap: 14px; }
.filter-group { width: min(245px, 28%); }
.filter-group label { display: block; margin-bottom: 6px; color: #626e86; font-size: 13px; font-weight: 700; }
.select-wrap { position: relative; }
.select-wrap select { width: 100%; height: 40px; appearance: none; padding: 0 35px 0 12px; border: 1px solid #e2e7f0; border-radius: 9px; outline: none; color: #34405a; background: #fff; font-size: 12px; font-weight: 600; cursor: pointer; }
.select-wrap select:focus { border-color: #8290e8; }
.select-wrap svg { position: absolute; top: 13px; right: 11px; width: 14px; height: 14px; pointer-events: none; fill: none; stroke: #7b879c; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.reset-button { height: 40px; display: inline-flex; align-items: center; gap: 7px; padding: 0 11px; border: 0; border-radius: 9px; color: #6a7590; background: transparent; font-size: 12px; font-weight: 700; cursor: pointer; transition: .15s ease; }
.reset-button:hover { color: var(--accent); background: var(--accent-soft); }
.reset-button svg { width: 15px; height: 15px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }

.results-section { padding: 36px 0 0; }
.results-heading { display: flex; align-items: flex-end; justify-content: space-between; gap: 20px; margin-bottom: 18px; }
.results-title-row { display: flex; align-items: center; gap: 11px; }
.results-heading h2 { margin: 0; font-family: 'Manrope', sans-serif; font-size: 20px; font-weight: 800; letter-spacing: -.6px; }
.result-count { padding: 4px 8px; border-radius: 20px; color: var(--accent); background: var(--accent-soft); font-size: 12px; font-weight: 800; }
.results-summary { margin: 5px 0 0; color: var(--muted); font-size: 12px; }
.results-note { display: flex; align-items: center; gap: 7px; padding-bottom: 3px; color: #78849a; font-size: 12px; font-weight: 600; }
.note-check { display: grid; place-items: center; width: 16px; height: 16px; border-radius: 50%; color: var(--green); background: var(--green-soft); font-size: 10px; font-weight: 800; }
.results-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 13px; }
.company-card { min-width: 0; padding: 18px 19px 16px; border: 1px solid #d7ddf1; border-radius: 14px; background: var(--surface); box-shadow: 0 5px 18px rgba(31, 48, 91, .025); transition: transform .18s ease, box-shadow .18s ease, border-color .18s ease; }
.company-card:hover { transform: translateY(-2px); border-color: #d7ddf1; box-shadow: 0 11px 26px rgba(31, 48, 91, .075); }
.card-topline { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
.company-name { margin: 0; color: #1c2740; font-family: 'Manrope', sans-serif; font-size: 15px; line-height: 1.42; font-weight: 800; letter-spacing: -.25px; overflow-wrap: anywhere; }
.status-badge { display: inline-flex; align-items: center; gap: 5px; flex: 0 0 auto; max-width: 155px; padding: 5px 8px; border-radius: 20px; font-size: 12px; line-height: 1.2; font-weight: 800; white-space: nowrap; }
.status-badge::before { content: ''; width: 5px; height: 5px; border-radius: 50%; background: currentColor; }
.status-active { color: var(--green); background: var(--green-soft); }
.status-strike-off { color: var(--red); background: var(--red-soft); }
.status-amalgamated { color: var(--violet); background: var(--violet-soft); }
.status-under-liquidation { color: var(--amber); background: var(--amber-soft); }
.status-other { color: #59657d; background: #eff2f7; }
.old-name { margin: 7px 0 0; color: #7b668f; font-size: 12px; overflow-wrap: anywhere; }
.old-name strong { color: #6f5b82; font-weight: 700; }
.company-number-row { display: flex; align-items: center; gap: 7px; margin: 14px 0 13px; padding: 8px 9px; border-radius: 8px; background: #f7f8fc; }
.company-number-label { color: #8993a7; font-size: 11px; font-weight: 700; white-space: nowrap; }
.company-number { min-width: 0; color: #47536d; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 11px; overflow-wrap: anywhere; }
.copy-button { width: 25px; height: 25px; display: grid; place-items: center; flex: 0 0 auto; margin-left: auto; border: 0; border-radius: 6px; color: #8290a7; background: transparent; cursor: pointer; }
.copy-button:hover { color: var(--accent); background: #e9edff; }
.copy-button svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
.copy-button.copied {
  color: #16835d;
  background: var(--green-soft);
  font-size: 14px;
  font-weight: 800;
  line-height: 1;
}

.copy-button.copied span {
  display: block;
  font-size: 14px;
  font-weight: 800;
}
.card-details { display: grid; grid-template-columns: 1fr 1fr; gap: 12px 16px; }
.detail-item { min-width: 0; }
.detail-label { display: block; margin-bottom: 3px; color: #939caf; font-size: 12px; font-weight: 700; letter-spacing: .2px; text-transform: uppercase; }
.detail-value { display: block; color: #3d4961; font-size: 12px; font-weight: 600; overflow-wrap: anywhere; }
.empty-state { margin-top: 8px; padding: 44px 20px; border: 1px dashed #d9dfeb; border-radius: 16px; background: rgba(255,255,255,.68); text-align: center; }
.empty-icon { width: 48px; height: 48px; display: grid; place-items: center; margin: 0 auto 14px; border-radius: 15px; color: #8490ac; background: #edf0f7; }
.empty-icon svg { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; }
.empty-state h3 { margin-bottom: 6px; font-family: 'Manrope', sans-serif; font-size: 19px; font-weight: 800; }
.empty-state > p { margin-bottom: 17px; color: var(--muted); font-size: 12px; }
.try-next { display: inline-block; padding: 14px 18px; border-radius: 10px; background: #f3f5fa; text-align: left; }
.try-next strong { display: block; margin-bottom: 6px; color: #495570; font-size: 11px; }
.try-next ul { margin: 0; padding-left: 17px; color: #68748c; font-size: 11px; line-height: 1.8; }
.primary-button { margin-top: 18px; padding: 10px 15px; border: 0; border-radius: 9px; color: #fff; background: var(--accent); font-size: 11px; font-weight: 700; cursor: pointer; transition: background .15s ease; }
.primary-button:hover { background: var(--accent-dark); }
.load-more-wrap { display: flex; justify-content: center; padding: 24px 0 4px; }
.load-more-button { padding: 10px 17px; border: 1px solid #dfe4ef; border-radius: 9px; color: #4f5c78; background: #fff; font-size: 11px; font-weight: 700; cursor: pointer; }
.load-more-button:hover { border-color: #c4ccef; color: var(--accent); background: #fafbff; }
.page-footer { display: flex; justify-content: space-between; gap: 20px; padding: 32px 0 24px; color: #98a1b2; font-size: 10px; }
.page-footer span:first-child { color: #77829a; font-weight: 700; }
.noscript-message { margin: 20px; padding: 15px; border-radius: 10px; color: #8d3434; background: #fff0ef; text-align: center; }

@media (max-width: 760px) {
  .topbar { height: 66px; padding: 0 20px; }
  .topbar-right { gap: 12px; }
  .local-indicator { display: none; }
  .page-shell { width: min(100% - 36px, 620px); }
  .hero { align-items: flex-start; flex-direction: column; gap: 23px; padding: 39px 0 27px; }
  h1 { font-size: clamp(34px, 8vw, 44px); letter-spacing: -1.7px; }
  .hero-description { font-size: 13px; }
.dataset-card {
  width: 100%;
  flex: 0 0 auto;
  min-height: auto;

  display: grid;
  grid-template-columns: 34px minmax(0, 1fr);
  grid-template-rows: auto auto;

  align-items: center;
  column-gap: 12px;
  row-gap: 4px;

  padding: 13px 15px;
}

.dataset-icon {
  grid-column: 1;
  grid-row: 1 / 3;
  margin: 0;
}

.dataset-card > div:nth-child(2) {
  grid-column: 2;
  grid-row: 1;
}

.dataset-divider {
  display: none;
}

.dataset-foot {
  grid-column: 2;
  grid-row: 2;
  margin-top: 0;
}
  .dataset-icon { grid-row: 1 / span 2; margin: 0; }
  .dataset-number { font-size: 21px; }
  .dataset-label { margin: 0; }
  .dataset-divider { display: none; }
  .dataset-foot { grid-column: 2; margin-top: 4px; }
  .search-panel { padding: 18px 16px 15px; border-radius: 14px; }
  .search-box { gap: 9px; min-height: 52px; padding: 0 11px; }
  .search-box input { font-size: 12px; }
  .search-shortcut { display: none; }
  .filter-row { display: grid; grid-template-columns: 1fr 1fr; gap: 11px; }
  .filter-group { width: auto; }
  .reset-button { grid-column: 1 / -1; justify-self: start; height: 31px; padding-left: 1px; }
  .results-section { padding-top: 29px; }
  .results-heading { align-items: flex-start; }
  .results-note { display: none; }
  .results-heading h2 { font-size: 18px; }
  .results-grid { grid-template-columns: 1fr; gap: 10px; }
  .company-card { padding: 16px; }
  .page-footer { flex-direction: column; gap: 5px; padding-top: 26px; }
}

@media (max-width: 390px) {
  .topbar { padding: 0 14px; }
  .page-shell { width: calc(100% - 28px); }
  .brand-name { font-size: 15px; }
  .upload-button { padding: 8px 9px; font-size: 10px; }
  .upload-button svg { width: 13px; height: 13px; }
  .card-topline { gap: 8px; }
  .company-name { font-size: 14px; }
  .status-badge { max-width: 120px; font-size: 8px; }
  .company-number-row { gap: 5px; }
  .company-number-label { font-size: 8px; }
  .company-number { font-size: 9px; }
}


/* =========================================
   DARK THEME
========================================= */

html[data-theme="dark"] {
  color-scheme: dark;

  /* Deep Obsidian Surfaces */
  --page: #07080b;           /* Near-black background */
  --surface: #0f1117;        /* Sleek dark cards */
  --surface-soft: #171a24;   /* Subtle hover / secondary buttons */

  /* Crisp High-Contrast Text */
  --ink: #f4f6fa;            /* Brighter primary text */
  --muted: #8b95a5;          /* Clean neutral gray */
  --muted-light: #636d7d;

  /* Subtle Glass-like Borders */
  --line: #202430;

  /* Modern Vibrant Accents */
  --accent: #7085ff;
  --accent-dark: #586ef5;
  --accent-soft: rgba(112, 133, 255, 0.14);

  --green: #34d399;
  --green-soft: rgba(52, 211, 153, 0.12);

  --amber: #fbbf24;
  --amber-soft: rgba(251, 191, 36, 0.12);

  --red: #f87171;
  --red-soft: rgba(248, 113, 113, 0.12);

  --violet: #a78bfa;
  --violet-soft: rgba(167, 139, 250, 0.12);

  --shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
}

/* Main page */
html[data-theme="dark"] body {
  background: var(--page);
  color: var(--ink);
}

/* Navbar */
html[data-theme="dark"] .topbar {
  border-bottom-color: var(--line);
  background: rgba(7, 8, 11, 0.85);
  backdrop-filter: blur(12px); /* Adds a modern frosted glass look */
}

/* Theme toggle and CSV button */
html[data-theme="dark"] .theme-toggle,
html[data-theme="dark"] .upload-button {
  border-color: var(--line);
  color: var(--ink);
  background: var(--surface-soft);
}

html[data-theme="dark"] .theme-toggle:hover,
html[data-theme="dark"] .upload-button:hover {
  border-color: #52658a;
  background: #263653;
  color: var(--accent);
}

/* Logo */
html[data-theme="dark"] .brand-mark {
  background: #5269d5;
  box-shadow: 0 5px 12px rgba(66, 89, 215, .25);
}

/* Dataset card */
html[data-theme="dark"] .dataset-card {
  border-color: var(--line);
}

html[data-theme="dark"] .dataset-foot {
  color: var(--muted);
}

/* Search panel */
html[data-theme="dark"] .search-panel {
  border-color: var(--line);
}

html[data-theme="dark"] .search-label {
  color: var(--ink);
}

html[data-theme="dark"] .search-box,
html[data-theme="dark"] .select-wrap select {
  border-color: #262b38;
  background: #0a0c10;
}



html[data-theme="dark"] .search-box:focus-within,
html[data-theme="dark"] .select-wrap select:focus {
  border-color: var(--accent);
  background: var(--surface);
  box-shadow: 0 0 0 4px rgba(112, 133, 255, 0.15);
}


html[data-theme="dark"] .search-icon {
  stroke: #a1afc8;
}

html[data-theme="dark"] .search-box input {
  color: var(--ink);
}

html[data-theme="dark"] .search-box input::placeholder {
  color: #8290a8;
}

html[data-theme="dark"] .clear-search {
  color: #c0cadb;
  background: #2a3650;
}

html[data-theme="dark"] .clear-search:hover {
  color: var(--accent);
  background: var(--accent-soft);
}

html[data-theme="dark"] .search-shortcut {
  border-color: var(--line);
  color: var(--muted);
  background: var(--surface-soft);
}

/* Filters */
html[data-theme="dark"] .filter-group label {
  color: #aab6ca;
}

html[data-theme="dark"] .select-wrap select {
  border-color: #35435b;
  color: var(--ink);
  background: #171a24;
}

html[data-theme="dark"] .select-wrap select:focus {
  border-color: var(--accent);
}

html[data-theme="dark"] .select-wrap svg {
  stroke: #a1afc8;
}

html[data-theme="dark"] .reset-button {
  color: #aab6ca;
}

html[data-theme="dark"] .reset-button:hover {
  color: var(--accent);
  background: var(--accent-soft);
}

/* Results heading */
html[data-theme="dark"] .results-note {
  color: #aab6ca;
}

/* Company cards */
html[data-theme="dark"] .company-card {
  border-color: var(--line);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);
}

html[data-theme="dark"] .company-card:hover {
  border-color: #32394a;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.5);
}

html[data-theme="dark"] .company-name {
  color: var(--ink);
}

/* Status badges */
html[data-theme="dark"] .status-other {
  color: #c2ccdc;
  background: #2b364a;
}

/* Previous company name */
html[data-theme="dark"] .old-name {
  color: #c4a5d9;
}

html[data-theme="dark"] .old-name strong {
  color: #d3b7e6;
}

/* Company number */
html[data-theme="dark"] .company-number-row {
  background: #141720;
  border: 1px solid #1e222e;
}

html[data-theme="dark"] .company-number-label {
  color: #91a0ba;
}

html[data-theme="dark"] .company-number {
  color: #d1d9e8;
}

/* Copy button */
html[data-theme="dark"] .copy-button {
  color: #9baac1;
}

html[data-theme="dark"] .copy-button:hover {
  color: var(--accent);
  background: #293756;
}

/* Company details */
html[data-theme="dark"] .detail-label {
  color: #93a2bb;
}

html[data-theme="dark"] .detail-value {
  color: #d0d9e9;
}

/* Empty search results */
html[data-theme="dark"] .empty-state {
  border-color: #262b38;
  background: rgba(15, 17, 23, 0.7);
}

html[data-theme="dark"] .empty-icon {
  color: #a9b6cc;
  background: #26334b;
}

html[data-theme="dark"] .try-next {
  background: #141720;
}

html[data-theme="dark"] .try-next strong {
  color: #d2dced;
}

html[data-theme="dark"] .try-next ul {
  color: #a8b4c8;
}

/* Buttons */
html[data-theme="dark"] .primary-button {
  background: #5269d5;
  color: #ffffff;
}

html[data-theme="dark"] .primary-button:hover {
  background: #4359bd;
}

html[data-theme="dark"] .load-more-button {
  border-color: #262b38;
  color: var(--ink);
  background: var(--surface);
}

html[data-theme="dark"] .load-more-button:hover {
  border-color: #3a4256;
  background: var(--surface-soft);
}

/* Footer */
html[data-theme="dark"] .page-footer {
  color: #8290a8;
}

html[data-theme="dark"] .page-footer span:first-child {
  color: #b0bdd1;
}

/* No JavaScript warning */
html[data-theme="dark"] .noscript-message {
  color: #ffaaaa;
  background: #40272b;
}

/* Mobile navbar adjustments */
@media (max-width: 390px) {
  .theme-toggle {
    width: 34px;
    height: 34px;
  }

  .theme-toggle svg {
    width: 17px;
    height: 17px;
  }

  .topbar-right {
    gap: 8px;
  }
}




/* =========================================
   PROFESSIONAL FOOTER
========================================= */

/* Full-width footer */
.site-footer {
  position: relative;
  left: 50%;
  transform: translateX(-50%);

  width: 100vw;
  max-width: none;
  box-sizing: border-box;

  margin-top: 55px;
  border-top: 1px solid #e5e9f1;
  background: #eef2f9;
  color: #65718a;
}

.footer-inner {
  width: min(1180px, calc(100% - 56px));
  max-width: 1180px;
  margin-left: auto;
  margin-right: auto;
  padding: 48px 0 20px;
  box-sizing: border-box;
}

/* Footer columns */

.footer-grid {
  display: grid;
  grid-template-columns: 1.5fr 0.85fr 1.2fr 1.25fr;
  gap: 38px;
}

/* Brand */

.footer-logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: var(--ink);
}

.footer-logo-mark {
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border-radius: 10px;
  background: #4259d7;
  color: #ffffff;
  font-family: 'Manrope', sans-serif;
  font-size: 20px;
  font-weight: 800;
}

.footer-logo-name {
  font-family: 'Manrope', sans-serif;
  font-size: 17px;
  font-weight: 800;
  letter-spacing: -0.6px;
}

.footer-logo-name span {
  color: var(--accent);
}

.footer-description {
  max-width: 285px;
  margin: 17px 0 19px;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.8;
}

/* Social icons */

.footer-socials {
  display: flex;
  align-items: center;
  gap: 10px;
}

.footer-social-link {
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border: 1px solid #dce2ed;
  border-radius: 9px;
  background: #ffffff;
  color: #65718a;
  transition: all 0.2s ease;
}

.footer-social-link svg {
  width: 17px;
  height: 17px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.footer-social-link:hover {
  border-color: #4259d7;
  background: #eef1ff;
  color: #4259d7;
  transform: translateY(-2px);
}

/* Footer navigation columns */

.footer-column {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

.footer-column h3 {
  margin: 0 0 7px;
  color: var(--ink);
  font-family: 'Manrope', sans-serif;
  font-size: 13px;
  font-weight: 800;
}

.footer-column > a,
.footer-link {
  color: var(--muted);
  font-size: 12px;
  font-weight: 500;
  line-height: 1.5;
  text-decoration: none;
  cursor: pointer;
  transition: color 0.18s ease;
}

.footer-column > a:hover,
.footer-link:hover {
  color: var(--accent);
}

/* Contact */

.footer-column > p {
  margin: 0;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.7;
}

.footer-column .footer-email {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  overflow-wrap: anywhere;
  color: var(--accent);
  font-size: 12px;
  font-weight: 700;
}

.footer-email svg {
  width: 16px;
  height: 16px;
  flex: 0 0 auto;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* Dataset information */

.footer-data-info {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  margin-top: 4px;
  padding: 11px;
  border: 1px solid var(--line);
  border-radius: 9px;
  background: var(--surface);
  color: var(--muted);
  font-size: 10px;
  line-height: 1.6;
}

.footer-data-dot {
  width: 7px;
  height: 7px;
  flex: 0 0 auto;
  margin-top: 5px;
  border-radius: 50%;
  background: #1eaa75;
}

/* Footer bottom */

.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 15px;
  margin-top: 42px;
  padding-top: 19px;
  border-top: 1px solid #dfe4ee;
}

.footer-bottom p {
  margin: 0;
  color: var(--muted-light);
  font-size: 11px;
}

.footer-copyright {
  font-weight: 600;
}

.footer-back-top {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--accent);
  font-size: 11px;
  font-weight: 700;
  text-decoration: none;
  transition: gap 0.18s ease;
}

.footer-back-top:hover {
  gap: 11px;
}

.footer-back-top svg {
  width: 15px;
  height: 15px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* =========================================
   DARK THEME FOOTER
========================================= */

html[data-theme="dark"] .site-footer {
  border-top-color: var(--line);
  background: #101b2d;
  color: #a5b2c8;
}

html[data-theme="dark"] .footer-logo {
  color: var(--ink);
}

html[data-theme="dark"] .footer-logo-mark {
  background: #5269d5;
}

html[data-theme="dark"] .footer-social-link {
  border-color: var(--line);
  background: #1b2940;
  color: #a5b2c8;
}

html[data-theme="dark"] .footer-social-link:hover {
  border-color: #6578cf;
  background: #29365b;
  color: #b4c0ff;
}

html[data-theme="dark"] .footer-column h3 {
  color: var(--ink);
}

html[data-theme="dark"] .footer-data-info {
  border-color: var(--line);
  background: #172338;
  color: #a5b2c8;
}

html[data-theme="dark"] .footer-bottom {
  border-top-color: var(--line);
}

/* =========================================
   RESPONSIVE FOOTER
========================================= */

/* Tablets */

@media (max-width: 900px) {
  .footer-grid {
    grid-template-columns: 1.3fr 1fr;
    gap: 35px 28px;
  }

  .footer-brand {
    grid-column: 1 / -1;
  }

  .footer-description {
    max-width: 420px;
  }
}

/* Mobile */

@media (max-width: 760px) {
  .site-footer {
    margin-top: 38px;
  }

  .footer-inner {
    width: min(100% - 36px, 620px);
    padding: 36px 0 18px;
  }

  .footer-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 30px 20px;
  }

  .footer-brand {
    grid-column: 1 / -1;
  }

  .footer-description {
    max-width: 380px;
  }

  .footer-bottom {
    align-items: flex-start;
    flex-direction: column;
    gap: 12px;
    margin-top: 30px;
  }

  .footer-bottom-note {
    max-width: 100%;
  }
}

/* Small phones */

@media (max-width: 390px) {
  .footer-inner {
    width: calc(100% - 28px);
  }

  .footer-grid {
    gap: 27px 14px;
  }

  .footer-column h3 {
    font-size: 12px;
  }

  .footer-column > a,
  .footer-link {
    font-size: 11px;
    overflow-wrap: anywhere;
  }

  .footer-description {
    font-size: 12px;
  }

  .footer-bottom p {
    font-size: 10px;
  }
}



.search-panel {
  scroll-margin-top: 85px;
}




/* =========================================
   FOOTER ANCHOR SCROLL FIX
========================================= */

#search-section {
  scroll-margin-top: 95px;
}

/* Mobile adjustment */
@media (max-width: 760px) {
  #search-section {
    scroll-margin-top: 82px;
  }
}

**File: `Pasted text (3).txt`**

'use strict';

const PAGE_SIZE = 24;
const elements = {
  search: document.getElementById('search-input'),
  clearSearch: document.getElementById('clear-search'),
  state: document.getElementById('state-filter'),
  status: document.getElementById('status-filter'),
  reset: document.getElementById('reset-filters'),
  emptyReset: document.getElementById('empty-reset'),
 upload: document.getElementById('csv-upload'),
themeToggle: document.getElementById('theme-toggle'),
themeColorMeta: document.querySelector('meta[name="theme-color"]'),
total: document.getElementById('total-companies'),
  datasetStatus: document.getElementById('dataset-status'),
  resultCount: document.getElementById('result-count'),
  summary: document.getElementById('results-summary'),
  grid: document.getElementById('results-grid'),
  empty: document.getElementById('empty-state'),
  emptyMessage: document.getElementById('empty-message'),
  loadMore: document.getElementById('load-more'),
  resultsSection: document.querySelector('.results-section')
};

let companies = [];
let visibleLimit = PAGE_SIZE;
let sourceName = 'companies.csv';
let searchTimer = null;

// =========================================
// DARK / LIGHT THEME
// =========================================

const THEME_STORAGE_KEY = 'company-finder-theme';

// Get previously saved theme
function getSavedTheme() {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === 'dark'
      ? 'dark'
      : 'light';
  } catch (error) {
    return 'light';
  }
}

// Apply selected theme
function applyTheme(theme) {
  const isDark = theme === 'dark';

  // Set theme on the HTML element
  document.documentElement.dataset.theme = isDark
    ? 'dark'
    : 'light';

  // Change button icon
  if (isDark) {
    // Sun icon (shown in dark mode)
    elements.themeToggle.innerHTML = `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4"/>
        <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>
      </svg>
    `;
  } else {
    // Moon icon (shown in light mode)
    elements.themeToggle.innerHTML = `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8a8.5 8.5 0 1 0 11.6 11.6Z"/>
      </svg>
    `;
  }

  // Update accessibility attributes
  elements.themeToggle.setAttribute(
    'aria-label',
    isDark ? 'Switch to light mode' : 'Switch to dark mode'
  );

  elements.themeToggle.setAttribute(
    'aria-pressed',
    String(isDark)
  );

  elements.themeToggle.title = isDark
    ? 'Switch to light mode'
    : 'Switch to dark mode';

  // Update browser address bar theme color
  if (elements.themeColorMeta) {
    elements.themeColorMeta.content = isDark
      ? '#07080b'
      : '#f5f7fb';
  }

  // Remember selected theme
  try {
    localStorage.setItem(
      THEME_STORAGE_KEY,
      isDark ? 'dark' : 'light'
    );
  } catch (error) {
    // Theme still works even if storage is unavailable
  }
}

// Parse CSV safely, including commas and line breaks inside quoted fields.
function parseCSV(text) {
  const rows = [];
  let row = [];
  let value = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    const next = text[i + 1];

    if (char === '"') {
      if (inQuotes && next === '"') {
        value += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      row.push(value);
      value = '';
    } else if ((char === '\n' || char === '\r') && !inQuotes) {
      if (char === '\r' && next === '\n') i += 1;
      row.push(value);
      if (row.some(cell => cell.trim() !== '')) rows.push(row);
      row = [];
      value = '';
    } else {
      value += char;
    }
  }

  row.push(value);
  if (row.some(cell => cell.trim() !== '')) rows.push(row);
  if (rows.length < 2) throw new Error('The CSV file does not contain any company records.');

  const headers = rows[0].map(header => header.replace(/^\uFEFF/, '').trim().toLowerCase());
  return rows.slice(1).map(cells => {
    const record = {};
    headers.forEach((header, index) => { record[header] = (cells[index] || '').trim(); });
    return {
      company_number: record.company_number || record.cin || record.registration_number || '',
      name: record.name || record.company_name || '',
      old_name: record.old_name || record.previous_name || record.former_name || '',
      state: record.state || record.registered_state || '',
      incorporated: record.incorporated || record.date_of_incorporation || record.incorporation_date || '',
      status: record.status || record.company_status || '',
      paid_up_capital_inr: record.paid_up_capital_inr || record.paid_up_capital || ''
    };
  }).filter(company => company.name || company.company_number);
}

function normalize(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

function normalizeTokens(value) {
  const aliases = { pvt: 'private', ltd: 'limited', co: 'company', corp: 'corporation' };
  return normalize(value).split(' ').filter(Boolean).map(token => aliases[token] || token);
}

function compact(value) {
  return String(value ?? '').toLowerCase().replace(/[^a-z0-9]/g, '');
}

function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  if (Math.abs(a.length - b.length) > Math.max(a.length, b.length) * 0.55) return Math.max(a.length, b.length);

  let previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i += 1) {
    const current = [i];
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      current[j] = Math.min(
        current[j - 1] + 1,
        previous[j] + 1,
        previous[j - 1] + cost
      );
    }
    previous = current;
  }
  return previous[b.length];
}

function similarity(a, b) {
  if (!a || !b) return 0;
  return 1 - levenshtein(a, b) / Math.max(a.length, b.length);
}

// Returns a relevance score for one field, allowing small spelling errors.
function scoreField(query, fieldValue, fieldWeight = 1) {
  const field = normalize(fieldValue);
  if (!field) return 0;
  const queryText = normalize(query);
  if (!queryText) return 0;
  if (field === queryText) return 1200 * fieldWeight;
  if (field.includes(queryText)) return (1000 + queryText.length / field.length * 30) * fieldWeight;

  const queryCompact = compact(query);
  const fieldCompact = compact(fieldValue);
  if (queryCompact.length >= 5 && fieldCompact.includes(queryCompact)) return 980 * fieldWeight;

  const queryTokens = normalizeTokens(query);
  const fieldTokens = normalizeTokens(fieldValue);
  if (!queryTokens.length) return 0;

  // Every search term must have a close match in the same company field.
  const tokenScores = queryTokens.map(queryToken => {
    let best = 0;
    for (const candidate of fieldTokens) {
      if (candidate === queryToken) return 1;
      if (queryToken.length < 4 || candidate.length < 4) continue;
      const score = similarity(queryToken, candidate);
      const threshold = Math.min(queryToken.length, candidate.length) <= 5 ? 0.70 : 0.62;
      if (score >= threshold && score > best) best = score;
    }
    return best;
  });

  if (tokenScores.some(score => score === 0)) {
    // A typo in a single long query can still find a similar company name.
    if (queryTokens.length === 1 && queryTokens[0].length >= 5) {
      const best = Math.max(0, ...fieldTokens.map(token => similarity(queryTokens[0], token)));
      return best >= 0.64 ? (650 + best * 100) * fieldWeight : 0;
    }
    return 0;
  }

  const average = tokenScores.reduce((sum, score) => sum + score, 0) / tokenScores.length;
  return (700 + average * 160) * fieldWeight;
}

function getMatchScore(company, query) {
  if (!query.trim()) return 1;
  return Math.max(
    scoreField(query, company.name, 1),
    scoreField(query, company.old_name, 0.97),
    scoreField(query, company.company_number, 1.04)
  );
}

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function formatDate(value) {
  if (!value) return 'Not listed';
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(date);
}

function formatCurrency(value) {
  const number = Number(String(value || '').replace(/[,₹\s]/g, ''));
  if (!Number.isFinite(number) || !value) return 'Not listed';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR', maximumFractionDigits: 0
  }).format(number);
}

function statusClass(status) {
  const key = normalize(status).replace(/ /g, '-');
  if (key === 'active') return 'status-active';
  if (key === 'strike-off') return 'status-strike-off';
  if (key === 'amalgamated') return 'status-amalgamated';
  if (key === 'under-liquidation') return 'status-under-liquidation';
  return 'status-other';
}

function fillFilters() {
  const states = [...new Set(companies.map(company => company.state).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  const statuses = [...new Set(companies.map(company => company.status).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  elements.state.innerHTML = '<option value="">All states</option>' + states.map(value => `<option value="${escapeHTML(value)}">${escapeHTML(value)}</option>`).join('');
  elements.status.innerHTML = '<option value="">All statuses</option>' + statuses.map(value => `<option value="${escapeHTML(value)}">${escapeHTML(value)}</option>`).join('');
}

function renderCard(company) {
  const oldName = company.old_name
    ? `<p class="old-name"><strong>Previously:</strong> ${escapeHTML(company.old_name)}</p>`
    : '';

  return `
    <article class="company-card">
      <div class="card-topline">
        <h3 class="company-name">${escapeHTML(company.name || 'Name not listed')}</h3>
        <span class="status-badge ${statusClass(company.status)}">${escapeHTML(company.status || 'Status not listed')}</span>
      </div>
      ${oldName}
      <div class="company-number-row">
        <span class="company-number-label">COMPANY NO.</span>
        <span class="company-number">${escapeHTML(company.company_number || 'Not listed')}</span>
        ${company.company_number ? `<button class="copy-button" type="button" data-copy="${escapeHTML(company.company_number)}" aria-label="Copy company number" title="Copy company number"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/></svg></button>` : ''}
      </div>
      <div class="card-details">
        <div class="detail-item"><span class="detail-label">Registered state</span><span class="detail-value">${escapeHTML(company.state || 'Not listed')}</span></div>
        <div class="detail-item"><span class="detail-label">Incorporated</span><span class="detail-value">${escapeHTML(formatDate(company.incorporated))}</span></div>
        <div class="detail-item"><span class="detail-label">Paid-up capital</span><span class="detail-value">${escapeHTML(formatCurrency(company.paid_up_capital_inr))}</span></div>
      </div>
    </article>`;
}

function getFilteredCompanies() {
  const query = elements.search.value.trim();
  const selectedState = elements.state.value;
  const selectedStatus = elements.status.value;

  return companies
    .map(company => ({ company, score: getMatchScore(company, query) }))
    .filter(item => item.score > 0)
    .filter(item => !selectedState || item.company.state === selectedState)
    .filter(item => !selectedStatus || item.company.status === selectedStatus)
    .sort((a, b) => {
      if (query && b.score !== a.score) return b.score - a.score;
      return a.company.name.localeCompare(b.company.name);
    })
    .map(item => item.company);
}

function render() {
  const filtered = getFilteredCompanies();
  const shown = filtered.slice(0, visibleLimit);
  const hasSearch = elements.search.value.trim().length > 0;
  const hasFilters = Boolean(elements.state.value || elements.status.value);

  elements.resultsSection.setAttribute('aria-busy', 'false');
  elements.resultCount.textContent = filtered.length.toLocaleString('en-IN');
  elements.summary.textContent = hasSearch || hasFilters
    ? `Showing ${shown.length.toLocaleString('en-IN')} of ${filtered.length.toLocaleString('en-IN')} matching ${filtered.length === 1 ? 'company' : 'companies'}.`
    : `Browse all ${companies.length.toLocaleString('en-IN')} records, or use search and filters to narrow the list.`;
  elements.grid.innerHTML = shown.map(renderCard).join('');
  elements.empty.hidden = filtered.length !== 0;
  elements.grid.hidden = filtered.length === 0;
  elements.loadMore.hidden = filtered.length <= shown.length;
  elements.loadMore.textContent = `Load more companies (${(filtered.length - shown.length).toLocaleString('en-IN')} remaining) ↓`;
  elements.clearSearch.hidden = !elements.search.value;

  if (!filtered.length) {
    const reason = hasSearch ? `No results for “${elements.search.value.trim()}”` : 'No companies match the selected filters';
    elements.emptyMessage.textContent = `${reason}. Try a shorter search, a previous company name, or broader filters.`;
  }
}

function resetAll() {
  elements.search.value = '';
  elements.state.value = '';
  elements.status.value = '';
  visibleLimit = PAGE_SIZE;
  render();
  elements.search.focus();
}

function setCompanies(text, fileName) {
  const parsed = parseCSV(text);
  if (!parsed.length) throw new Error('No company records were found in this CSV file.');
  companies = parsed;
  sourceName = fileName || 'companies.csv';
  visibleLimit = PAGE_SIZE;
  elements.total.textContent = companies.length.toLocaleString('en-IN');
  elements.datasetStatus.textContent = `Loaded from ${sourceName}`;
  elements.empty.querySelector('h3').textContent = 'No companies found';
  elements.empty.querySelector('.try-next').hidden = false;
  elements.emptyReset.hidden = false;
  fillFilters();
  render();
}

async function loadDefaultCSV() {
  try {
    const response = await fetch('./companies.csv');
    if (!response.ok) throw new Error('Could not load companies.csv.');
    const text = await response.text();
    setCompanies(text, 'companies.csv');
  } catch (error) {
    elements.resultsSection.setAttribute('aria-busy', 'false');
    elements.total.textContent = '—';
    elements.datasetStatus.textContent = 'CSV not loaded';
    elements.resultCount.textContent = 'Unavailable';
    elements.summary.textContent = 'The company CSV could not be loaded.';
    elements.grid.hidden = true;
    elements.empty.hidden = false;
    elements.empty.querySelector('h3').textContent = 'Could not load the company list';
    elements.emptyMessage.textContent = 'Keep companies.csv in the same folder as index.html, then run the site using VS Code Live Server. You can also use “Replace CSV” to select the file.';
    elements.empty.querySelector('.try-next').hidden = true;
    elements.emptyReset.hidden = true;
    console.error(error);
  }
}

elements.search.addEventListener('input', () => {
  visibleLimit = PAGE_SIZE;
  window.clearTimeout(searchTimer);
  searchTimer = window.setTimeout(render, 90);
});
elements.clearSearch.addEventListener('click', () => {
  elements.search.value = '';
  visibleLimit = PAGE_SIZE;
  render();
  elements.search.focus();
});
elements.state.addEventListener('change', () => { visibleLimit = PAGE_SIZE; render(); });
elements.status.addEventListener('change', () => { visibleLimit = PAGE_SIZE; render(); });
elements.reset.addEventListener('click', resetAll);
elements.emptyReset.addEventListener('click', resetAll);
elements.loadMore.addEventListener('click', () => { visibleLimit += PAGE_SIZE; render(); });

elements.grid.addEventListener('click', async event => {
  const button = event.target.closest('[data-copy]');
  if (!button) return;

  const value = button.dataset.copy;

  // Save the original copy icon
  const originalIcon = button.dataset.originalIcon || button.innerHTML;
  button.dataset.originalIcon = originalIcon;

  try {
    await navigator.clipboard.writeText(value);

    // Replace copy icon with checkmark
    button.innerHTML = '<span aria-hidden="true">✓</span>';

    button.classList.add('copied');
    button.setAttribute('aria-label', 'Company number copied');
    button.title = 'Copied';

    // Restore original icon after 1.3 seconds
    window.clearTimeout(button.copyResetTimer);

    button.copyResetTimer = window.setTimeout(() => {
      button.innerHTML = originalIcon;
      button.classList.remove('copied');
      button.setAttribute('aria-label', 'Copy company number');
      button.title = 'Copy company number';

      delete button.dataset.originalIcon;
      delete button.copyResetTimer;
    }, 1300);

  } catch (error) {
    button.title = 'Copy not available in this browser';
  }
});

elements.upload.addEventListener('change', async event => {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  try {
    const text = await file.text();
    setCompanies(text, file.name);
    elements.search.value = '';
    elements.state.value = '';
    elements.status.value = '';
    render();
  } catch (error) {
    window.alert(`Unable to read this CSV: ${error.message}`);
  } finally {
    elements.upload.value = '';
  }
});

// Theme toggle click event
elements.themeToggle.addEventListener('click', () => {
  const currentTheme = document.documentElement.dataset.theme;

  const newTheme = currentTheme === 'dark'
    ? 'light'
    : 'dark';

  applyTheme(newTheme);
});


// Apply previously saved theme
applyTheme(getSavedTheme());

// Automatically update copyright year
const footerYear = document.getElementById('footer-year');

if (footerYear) {
  footerYear.textContent = new Date().getFullYear();
}

// Load company records
loadDefaultCSV();

---

## Assistant

_Dec 23, 2026, 5:46 PM_

We'll modify your existing code without changing the fuzzy-search algorithm, company cards, CSV loading, theme toggle, or footer.

I've reviewed your three attached files. Your current JavaScript calls `render()` on every input event and reads the live input value when matching companies. We'll separate the **typed search text** from the **submitted search query**\. This is the key change. (Pasted text (3).txt, lines 320–358) (Pasted text (3).txt, lines 407–421)

Follow these steps in order.

# Step 1. Update `index.html`

Find your existing search section. Currently, it starts with\:

```html
<label class="search-label" for="search-input">Search companies</label>
<div class="search-box">
```

Replace the search label, search box and search hint with this\:

```html

<label class="search-label" for="search-input">
  Search companies
</label>

<!-- Click-to-search form -->
<form id="search-form" class="search-box" novalidate>

  <svg class="search-icon" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="10.8" cy="10.8" r="6.8" />
    <path d="m16 16 4.2 4.2" />
  </svg>

  <input
    id="search-input"
    type="search"
    maxlength="150"
    autocomplete="off"
    spellcheck="false"
    placeholder="Try a company name, old name or company number…"
    aria-describedby="search-hint search-feedback"
  />

  <!-- Clear search button -->
  <button
    id="clear-search"
    class="clear-search"
    type="button"
    aria-label="Clear search"
    title="Clear search"
    hidden
  >
    ✕
  </button>

  <!-- Search submit button -->
  <button id="search-submit" class="search-submit" type="submit">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="6.8"/>
      <path d="m16 16 4.2 4.2"/>
    </svg>
    <span>Search</span>
  </button>

</form>

<!-- Search validation and feedback -->
<p
  id="search-feedback"
  class="search-feedback"
  role="status"
  aria-live="polite"
  hidden
></p>

<p id="search-hint" class="search-hint">
  Results appear after you click Search or press Enter.
  Spelling mistakes are okay — similar matches will be shown too.
</p>
```

**What changed?**

- Your search area is now a HTML form.  
- The Search button submits the form.  
- Pressing Enter automatically submits it.  
- The input has a 150-character limit.  
- The existing clear button is retained.  
- An inline feedback area displays validation messages.

Keep the rest of your search section, including the state and status filters, unchanged.

# Step 2. Update `style.css`

We'll add styling for the Search button and validation messages.

Go to the very bottom of your existing `style.css` and paste\:

```css

/* =========================================
   CLICK-TO-SEARCH STYLING
========================================= */

/* Search input should use available space */
.search-box input {
  flex: 1 1 auto;
  min-width: 0;
}

/* Search button */
.search-submit {
  height: 39px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex: 0 0 auto;

  padding: 0 16px;
  border: 1px solid var(--accent);
  border-radius: 9px;

  color: #ffffff;
  background: var(--accent);

  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;

  cursor: pointer;
  transition: all 0.18s ease;
}

.search-submit svg {
  width: 15px;
  height: 15px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
}

.search-submit:hover {
  border-color: var(--accent-dark);
  background: var(--accent-dark);
  transform: translateY(-1px);
}

.search-submit:active {
  transform: translateY(0);
}

/* Validation and search feedback */
.search-feedback {
  margin: 9px 0 0 2px;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.6;
}

.search-feedback[data-kind="error"] {
  color: var(--red);
}

.search-feedback[data-kind="info"] {
  color: var(--muted);
}

.search-feedback[hidden] {
  display: none;
}

/* Dark mode */
html[data-theme="dark"] .search-submit {
  color: #ffffff;
  background: #5269d5;
  border-color: #5269d5;
}

html[data-theme="dark"] .search-submit:hover {
  background: #657cf0;
  border-color: #657cf0;
}

/* Mobile adjustments */
@media (max-width: 760px) {
  .search-box {
    gap: 8px;
  }

  .search-submit {
    height: 36px;
    padding: 0 12px;
    font-size: 11px;
    gap: 6px;
  }

  .search-submit svg {
    width: 14px;
    height: 14px;
  }
}

/* Small phones */
@media (max-width: 390px) {
  .search-box {
    gap: 6px;
    padding: 0 8px;
  }

  .search-submit {
    padding: 0 9px;
  }

  .clear-search {
    width: 24px;
    height: 24px;
  }
}
```

This automatically supports both your light and dark themes.

# Step 3. Update `script.js`

This is where we change the actual search behavior.

### A. Update the elements object

At the beginning of your JavaScript file, find\:

```javascript
const elements = {
  search: document.getElementById('search-input'),
```

Add two new properties at the beginning of the object\:

```javascript
const elements = {
  searchForm: document.getElementById('search-form'),
  searchFeedback: document.getElementById('search-feedback'),

  search: document.getElementById('search-input'),
  // Keep all your other existing properties unchanged
```

Don't replace the entire elements object. Just add these two properties.

### B. Add new search variables

Find\:

```javascript
let companies = [];
let visibleLimit = PAGE_SIZE;
let sourceName = 'companies.csv';
let searchTimer = null;
```

Replace it with\:

```javascript
let companies = [];
let visibleLimit = PAGE_SIZE;
let sourceName = 'companies.csv';

// Click-to-search state
const MAX_SEARCH_LENGTH = 150;

let submittedQuery = '';
let hasSubmittedSearch = false;
let isSearchDirty = true;
```

You can remove `searchTimer` because we won't use delayed rendering anymore.

### C. Update `getFilteredCompanies()`

Find this line inside your existing function\:

```javascript
const query = elements.search.value.trim();
```

Replace it with\:

```javascript
const query = submittedQuery;
```

This is important.

Now the search algorithm will use only the query that the user has actually submitted, rather than the text currently being typed.

Keep the rest of `getFilteredCompanies()` exactly as it is.

### D. Replace the `render()` function

Find your existing\:

```javascript
function render() {
```

Replace the entire `render()` function with this\:

```javascript

// Display search feedback
function setSearchFeedback(message = '', kind = 'info') {
  elements.searchFeedback.textContent = message;

  if (message) {
    elements.searchFeedback.dataset.kind = kind;
    elements.searchFeedback.hidden = false;
  } else {
    elements.searchFeedback.hidden = true;
    delete elements.searchFeedback.dataset.kind;
  }
}

// Show initial state or pending-search state
function renderSearchPrompt() {
  const pendingSearch = hasSubmittedSearch && isSearchDirty;

  elements.resultsSection.setAttribute('aria-busy', 'false');

  elements.resultCount.textContent = 'Ready';

  elements.summary.textContent = pendingSearch
    ? 'Your updated search has not been submitted yet.'
    : `Search ${companies.length.toLocaleString('en-IN')} company records to find matching companies.`;

  elements.grid.innerHTML = '';
  elements.grid.hidden = true;

  elements.empty.hidden = false;

  elements.empty.querySelector('h3').textContent =
    'Ready to search';

  elements.emptyMessage.textContent = pendingSearch
    ? 'Click Search or press Enter to view the updated company results.'
    : 'Enter a company name, previous name, or company number, then click Search or press Enter.';

  elements.empty.querySelector('.try-next').hidden = true;
  elements.emptyReset.hidden = true;
  elements.loadMore.hidden = true;

  elements.clearSearch.hidden = !elements.search.value;
}

// Main results rendering
function render() {

  // Never display results for an unsubmitted query
  if (!hasSubmittedSearch || isSearchDirty) {
    renderSearchPrompt();
    return;
  }

  const filtered = getFilteredCompanies();
  const shown = filtered.slice(0, visibleLimit);

  const hasFilters = Boolean(
    elements.state.value || elements.status.value
  );

  elements.resultsSection.setAttribute('aria-busy', 'false');

  elements.resultCount.textContent =
    filtered.length.toLocaleString('en-IN');

  const filterText = hasFilters
    ? ' after applying the selected filters'
    : '';

  elements.summary.textContent =
    `Showing ${shown.length.toLocaleString('en-IN')} of ` +
    `${filtered.length.toLocaleString('en-IN')} matching ` +
    `${filtered.length === 1 ? 'company' : 'companies'} ` +
    `for "${submittedQuery}"${filterText}.`;

  elements.grid.innerHTML = shown.map(renderCard).join('');

  elements.empty.hidden = filtered.length !== 0;
  elements.grid.hidden = filtered.length === 0;

  elements.loadMore.hidden = filtered.length <= shown.length;

  elements.loadMore.textContent =
    `Load more companies (${(filtered.length - shown.length).toLocaleString('en-IN')} remaining) ↓`;

  elements.clearSearch.hidden = !elements.search.value;

  // No matching results
  if (filtered.length === 0) {

    elements.empty.querySelector('h3').textContent =
      'No matching companies found';

    elements.emptyMessage.textContent =
      'No matching company found. Please check the spelling and try again.';

    elements.empty.querySelector('.try-next').hidden = false;
    elements.emptyReset.hidden = false;
  }
}

// Reset search and filters
function resetAll() {

  elements.search.value = '';

  elements.state.value = '';
  elements.status.value = '';

  submittedQuery = '';
  hasSubmittedSearch = false;
  isSearchDirty = true;

  visibleLimit = PAGE_SIZE;

  setSearchFeedback('');

  render();

  elements.search.focus();
}
```

**What this changes\:**

- Initially, the company cards are hidden.  
- Results only appear after a valid search submission.  
- When the user starts editing a submitted query, the previous results are hidden.  
- The old submitted query is not silently replaced.  
- The fuzzy matching algorithm remains unchanged.  
- Load more continues to work.

### E. Update `setCompanies()`

Find your existing `setCompanies()` function.

Inside it, immediately after\:

```javascript
companies = parsed;
sourceName = fileName || 'companies.csv';
```

Add\:

```javascript
// Reset search when a new CSV is loaded
elements.search.value = '';

elements.state.value = '';
elements.status.value = '';

submittedQuery = '';
hasSubmittedSearch = false;
isSearchDirty = true;

setSearchFeedback('');
```

Keep the remaining code in the function unchanged.

This ensures that loading a different CSV starts with a fresh search.

### F. Replace the old search event listeners

This is the most important replacement.

Find the old block beginning with\:

```javascript
elements.search.addEventListener('input', () => {
```

And ending with\:

```javascript
elements.emptyReset.addEventListener('click', resetAll);
```

Delete that entire block and replace it with the following\:

```javascript

// =========================================
// CLICK-TO-SEARCH EVENT HANDLERS
// =========================================

// Prevent text insertion beyond 150 characters
elements.search.addEventListener('beforeinput', event => {

  if (!event.inputType?.startsWith('insert')) return;
  if (typeof event.data !== 'string') return;

  const start = elements.search.selectionStart ??
    elements.search.value.length;

  const end = elements.search.selectionEnd ??
    elements.search.value.length;

  const nextLength =
    elements.search.value.length -
    (end - start) +
    event.data.length;

  if (nextLength > MAX_SEARCH_LENGTH) {
    event.preventDefault();

    setSearchFeedback(
      'Search is limited to 150 characters. Please shorten your query.',
      'error'
    );
  }
});

// Prevent pasting excessively long text
elements.search.addEventListener('paste', event => {

  const pastedText =
    event.clipboardData?.getData('text/plain') || '';

  const start = elements.search.selectionStart ??
    elements.search.value.length;

  const end = elements.search.selectionEnd ??
    elements.search.value.length;

  const nextLength =
    elements.search.value.length -
    (end - start) +
    pastedText.length;

  if (nextLength > MAX_SEARCH_LENGTH) {
    event.preventDefault();

    setSearchFeedback(
      'Search is limited to 150 characters. Please shorten your query.',
      'error'
    );
  }
});

// Input changes do not run the search
elements.search.addEventListener('input', () => {

  isSearchDirty = true;

  elements.clearSearch.hidden = !elements.search.value;

  if (elements.search.value.length > MAX_SEARCH_LENGTH) {

    elements.search.value =
      elements.search.value.slice(0, MAX_SEARCH_LENGTH);

    setSearchFeedback(
      'Search is limited to 150 characters. Please shorten your query.',
      'error'
    );

  } else if (hasSubmittedSearch) {

    setSearchFeedback(
      'Search text changed. Click Search or press Enter to update results.',
      'info'
    );

  } else {

    setSearchFeedback('');
  }

  // Hide previous results until the new query is submitted
  render();
});

// Submit search using button or Enter
elements.searchForm.addEventListener('submit', event => {

  event.preventDefault();

  const rawQuery = elements.search.value;
  const query = rawQuery.trim();

  // Validate maximum length
  if (rawQuery.length > MAX_SEARCH_LENGTH) {

    setSearchFeedback(
      'Search is limited to 150 characters. Please shorten your query.',
      'error'
    );

    return;
  }

  // Validate empty input
  if (!query) {

    submittedQuery = '';
    hasSubmittedSearch = false;
    isSearchDirty = true;

    visibleLimit = PAGE_SIZE;

    render();

    setSearchFeedback(
      'Please enter a company name to search.',
      'error'
    );

    elements.search.focus();

    return;
  }

  // Save submitted search
  submittedQuery = query;

  hasSubmittedSearch = true;
  isSearchDirty = false;

  visibleLimit = PAGE_SIZE;

  setSearchFeedback('');

  // Display matching results
  render();
});

// Clear search and its results
elements.clearSearch.addEventListener('click', () => {

  elements.search.value = '';

  submittedQuery = '';
  hasSubmittedSearch = false;
  isSearchDirty = true;

  visibleLimit = PAGE_SIZE;

  setSearchFeedback('');

  render();

  elements.search.focus();
});

// State and status filters
function handleFilterChange() {

  visibleLimit = PAGE_SIZE;

  // Filters refine an already submitted search.
  // They cannot trigger an unsubmitted search.
  render();
}

elements.state.addEventListener('change', handleFilterChange);
elements.status.addEventListener('change', handleFilterChange);

// Existing reset buttons
elements.reset.addEventListener('click', resetAll);
elements.emptyReset.addEventListener('click', resetAll);

// Load more companies
elements.loadMore.addEventListener('click', () => {

  visibleLimit += PAGE_SIZE;

  render();
});
```

This replaces your previous automatic input-based rendering. Your existing copy button event listener should remain immediately after this block, unchanged.

---

# Step 4. How the new website will behave

## Company Finder – Search preview

**Search companies**

[Input placeholder: Enter a company name\.\.\.] (Current value unavailable.)

Click Search or press Enter in the actual website. /

This is an interactive demonstration of the click-to-search behavior, not connected to your CSV.

| User action | Expected behavior |  
|--------|--------|  
| Open website | No company results displayed |  
| Start typing | No results displayed |  
| Click Search | Matching companies displayed |  
| Press Enter | Matching companies displayed |  
| Submit empty input | Shows "Please enter a company name to search." |  
| No matching company | Shows your specified no-match message |  
| Enter more than 150 characters | Displays the character-limit validation |  
| Click ✕ | Clears input and resets results |  
| Change state/status after search | Refines the submitted search |  
| Click Load More | Displays additional matching companies |

# Step 5. Test these scenarios in VS Code

After saving all three files, refresh your website using `Ctrl + Shift + R`\.

Try these five tests\:

1. **Automatic search test\:** Type `Tata` and wait. No results should appear until you click Search.  
2. **Enter key test\:** Type `Reliance` and press Enter. Results should appear.  
3. **Empty input test\:** Click Search without entering anything. The empty-input message should appear below the search box.  
4. **Spelling test\:** Search for a company with an intentional spelling mistake. Your existing fuzzy-search algorithm should still find similar companies.  
5. **Clear test\:** Search for a company, click ✕, and check that the results disappear and the initial search prompt returns.

---

## Final implementation notes

You do not need to change\:

- Your CSV parser or company data structure.  
- `scoreField()`, `similarity()` or `levenshtein()`\.  
- Your company card design.  
- The copy-to-clipboard functionality.  
- Dark/light theme toggle.  
- Navbar, footer or sticky scrolling.  
- Any package or dependency.

**One important detail\:** The 150-character limit applies to both typing and pasting. The Search form handles Enter automatically, so you don't need a separate keyboard event listener.

The result is a more controlled search experience: users can finish entering their query before requesting results, and they won't see stale company cards while editing a new query.

---

## Human

_Dec 23, 2026, 9:46 PM_

i want to implement a feature that highlights the matching company name in the search result card whenever a user searches for a company, highlight only the matching word within the relevant card, making it visually distinct from the rest of the text,  
the highlight should remain visible for 3 seconds and then automatically disappear.  
apply this functionality to  "search by Company Name",  "search by Old Name", etc means to any searched text which is in the card  
use my existing code structure (attached) and preserve the current search logic, UI design, and responsive layout

**File: `Pasted text(2).txt`**

<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#f4f6fb" />
    <meta
      name="description"
      content="Search and explore company records by name, previous name or company number."
    />
    <title>Company Finder</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&family=Manrope:wght@500;600;700;800&display=swap"
      rel="stylesheet"
    />
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <header class="topbar">
      <a class="brand" href="#top" aria-label="Company Finder home">
        <span class="brand-mark" aria-hidden="true">C</span>
        <span class="brand-name">Company<span>Finder</span></span>
      </a>
      <div class="topbar-right">
        <button
          id="theme-toggle"
          class="theme-toggle"
          type="button"
          aria-label="Switch to dark mode"
          aria-pressed="false"
          title="Switch to dark mode"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8a8.5 8.5 0 1 0 11.6 11.6Z"
            />
          </svg>
        </button>
        <label
          class="upload-button"
          for="csv-upload"
          title="Load a different CSV file"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M5 15.5v3A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5v-3"
            />
          </svg>
          <span>Replace CSV</span>
        </label>
        <input
          id="csv-upload"
          class="visually-hidden"
          type="file"
          accept=".csv,text/csv"
        />
      </div>
    </header>

    <main id="top" class="page-shell">
      <section class="hero" aria-labelledby="page-title">
        <div class="hero-copy">
          <div class="eyebrow">
            <span class="eyebrow-dot" aria-hidden="true"></span>
            COMPANY DIRECTORY
          </div>
          <h1 id="page-title">
            Find the right company.<br /><span>Without the guesswork.</span>
          </h1>
          <p class="hero-description">
            Search by company name, previous name, or company number. Even a
            small spelling mistake won't get in your way.
          </p>
        </div>

        <aside class="dataset-card" aria-label="Dataset summary">
          <div class="dataset-top">
            <div class="dataset-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path
                  d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 18.5zM8 7h8M8 11h8M8 15h5"
                />
              </svg>
            </div>
            <span class="dataset-badge">LOCAL CSV</span>
          </div>
          <div class="dataset-number" id="total-companies">—</div>
          <div class="dataset-label">companies in this dataset</div>
          <div class="dataset-divider"></div>
          <div class="dataset-foot">
            <span id="status-dot" class="indicator-dot"></span>
            <span id="dataset-status">Loading company records…</span>
          </div>
        </aside>
      </section>

      <section
        id="search-section"
        class="search-panel"
        aria-label="Search and filter companies"
      >
        <div class="search-label">
          <label for="search-input">Search companies</label>
          <span class="search-label-tip">Fuzzy matching enabled</span>
        </div>

        <form id="search-form" class="search-box" novalidate>
          <svg class="search-icon" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 4.2 4.2" />
          </svg>

          <input
            id="search-input"
            type="search"
            maxlength="150"
            autocomplete="off"
            spellcheck="false"
            placeholder="Try a company name, old name, or company number…"
            aria-describedby="search-hint search-feedback"
          />

          <button
            id="clear-search"
            class="clear-search"
            type="button"
            aria-label="Clear search"
            title="Clear search"
            hidden
          >
            ✕
          </button>

          <button id="search-submit" class="search-submit" type="submit">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="10.8" cy="10.8" r="6.8" />
              <path d="m16 16 4.2 4.2" />
            </svg>
            <span>Search</span>
          </button>
        </form>

        <p
          id="search-feedback"
          class="search-feedback"
          role="status"
          aria-live="polite"
          hidden
        ></p>

        <p id="search-hint" class="search-hint">
          Results appear after you click Search or press Enter. Spelling
          mistakes are okay — similar matches will be shown too.
        </p>

        <div class="filter-row">
          <div class="filter-group">
            <label for="state-filter">State</label>
            <div class="select-wrap">
              <select id="state-filter">
                <option value="">All states</option>
              </select>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m7 10 5 5 5-5" />
              </svg>
            </div>
          </div>

          <div class="filter-group">
            <label for="status-filter">Company status</label>
            <div class="select-wrap">
              <select id="status-filter">
                <option value="">All statuses</option>
              </select>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m7 10 5 5 5-5" />
              </svg>
            </div>
          </div>

          <button id="reset-filters" class="reset-button" type="button">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 11a8 8 0 1 1 2.2 5.5M4 5v6h6" />
            </svg>
            Reset filters
          </button>
        </div>
      </section>

      <section class="results-section" aria-live="polite" aria-busy="true">
        <div class="results-heading">
          <div>
            <div class="results-title-row">
              <h2>Company results</h2>
              <span id="result-count" class="result-count">Loading…</span>
            </div>
            <p id="results-summary" class="results-summary">
              Getting your company directory ready.
            </p>
          </div>
          <div class="results-note">
            <span class="note-check">✓</span>
            Checks current &amp; previous names
          </div>
        </div>

        <div id="results-grid" class="results-grid"></div>

        <div id="empty-state" class="empty-state" hidden>
          <div class="empty-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m15.5 15.5 4 4M8 10.5h5" />
            </svg>
          </div>
          <h3>No companies found</h3>
          <p id="empty-message">
            We couldn't find a company matching that search.
          </p>
          <div class="try-next">
            <strong>Things to try next</strong>
            <ul>
              <li>Check the spelling, or search with fewer letters.</li>
              <li>Try an old company name or part of the company number.</li>
              <li>Clear one or both filters to broaden your results.</li>
            </ul>
          </div>
          <div class="empty-actions">
            <button id="empty-reset" class="primary-button" type="button">
              Clear search and filters
            </button>
            <button
              id="load-demo"
              class="secondary-button"
              type="button"
              hidden
            >
              Load sample dataset
            </button>
          </div>
        </div>

        <div class="load-more-wrap">
          <button id="load-more" class="load-more-button" type="button" hidden>
            Load more companies <span aria-hidden="true">↓</span>
          </button>
        </div>
      </section>
    </main>

    <footer class="site-footer" id="site-footer">
      <div class="footer-inner">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="#top" class="footer-logo">
              <span class="footer-logo-mark">C</span>
              <span class="footer-logo-name">Company<span>Finder</span></span>
            </a>

            <p class="footer-description">
              Find the right company without the guesswork. Search company
              records using current names, previous names, or company numbers
              with ease.
            </p>

            <div class="footer-socials">
              <a
                href="https://github.com/prateek4576"
                class="footer-social-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M9 19c-4.3 1.3-4.3-2.2-6-2.5m12 5v-3.5c0-1 .1-1.5-.5-2.1 3.3-.4 6.8-1.6 6.8-7.2a5.6 5.6 0 0 0-1.5-3.9 5.2 5.2 0 0 0-.1-3.8s-1.2-.4-4 1.5a13.7 13.7 0 0 0-7.3 0C5.6 1.6 4.4 2 4.4 2a5.2 5.2 0 0 0-.1 3.8 5.6 5.6 0 0 0-1.5 3.9c0 5.6 3.5 6.8 6.8 7.2-.5.5-.6 1.1-.5 2.1V21"
                  />
                </svg>
              </a>

              <a
                href="https://www.linkedin.com/in/prateek-jangir-software-developer/"
                class="footer-social-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z"
                  />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>

          <div class="footer-column">
            <h3>Quick Links</h3>
            <a href="#top">Home</a>
            <a href="#search-section">Search Companies</a>
            <a href="#results-grid">Company Results</a>
            <a href="#site-footer">About</a>
          </div>

          <div class="footer-column">
            <h3>Explore Directory</h3>
            <a href="#search-section">Search by Company Name</a>
            <a href="#search-section">Search by Old Name</a>
            <a href="#search-section">Search by Company Number</a>
            <a href="#search-section">Filter by State</a>
            <a href="#search-section">Filter by Status</a>
            <label class="footer-link" for="csv-upload">Replace CSV</label>
          </div>

          <div class="footer-column footer-contact">
            <h3>Contact &amp; Information</h3>
            <p>Have questions or suggestions? Feel free to get in touch.</p>
            <a href="mailto:prateekjangir4576@gmail.com" class="footer-email">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              prateekjangir4576@gmail.com
            </a>
            <div class="footer-data-info">
              <span class="footer-data-dot"></span>
              <span>
                Company data is loaded from your selected CSV and stays private
                in this browser session.
              </span>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <p class="footer-copyright">
            © <span id="footer-year">2026</span> Company Finder. All rights
            reserved.
          </p>
          <p class="footer-bottom-note">Built for easier company discovery.</p>
          <a href="#top" class="footer-back-top">
            Back to top
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 19V5m-7 7 7-7 7 7" />
            </svg>
          </a>
        </div>
      </div>
    </footer>

    <div
      id="toast-region"
      class="toast-region"
      aria-live="polite"
      aria-atomic="true"
    ></div>

    <noscript>
      <div class="noscript-message">
        Please enable JavaScript to use Company Finder.
      </div>
    </noscript>

    <script src="script.js"></script>
  </body>
</html>

**File: `Pasted text (2)(3).txt`**

"use strict";

const PAGE_SIZE = 24;
const MAX_SEARCH_LENGTH = 150;
const THEME_STORAGE_KEY = "company-finder-theme";

// Sample CSV used only when user clicks "Load sample dataset"
const SAMPLE_CSV = [
  "company_number,name,old_name,state,incorporated,status,paid_up_capital_inr",
  "U72900MH2018PTC312456,Aurora Cloud Technologies Private Limited,Aurora Softwares Pvt Ltd,Maharashtra,2018-04-12,Active,25000000",
  "U62011KA2020PTC139874,Northstar FinTech Solutions Private Limited,,Karnataka,2020-09-03,Active,12000000",
  "U45200DL2015PTC284110,Horizon Urban Infrastructure Limited,Horizon Builders Pvt Ltd,Delhi,2015-02-22,Under Liquidation,8500000",
  "U74999TN2012PTC087654,Bluewave Logistics India Private Limited,,Tamil Nadu,2012-11-18,Strike Off,1500000",
  "U24230GJ2016PTC091234,Verdant Biotech Labs Private Limited,Greenleaf Pharma Pvt Ltd,Gujarat,2016-06-30,Active,42000000",
  "U72200HR2019PTC078912,Apex Robotics & Automation Private Limited,,Haryana,2019-01-15,Amalgamated,18500000",
].join("\n");

const elements = {
  searchForm: document.getElementById("search-form"),
  searchFeedback: document.getElementById("search-feedback"),
  search: document.getElementById("search-input"),
  clearSearch: document.getElementById("clear-search"),
  state: document.getElementById("state-filter"),
  status: document.getElementById("status-filter"),
  reset: document.getElementById("reset-filters"),
  emptyReset: document.getElementById("empty-reset"),
  loadDemo: document.getElementById("load-demo"),
  upload: document.getElementById("csv-upload"),
  themeToggle: document.getElementById("theme-toggle"),
  themeColorMeta: document.querySelector('meta[name="theme-color"]'),
  total: document.getElementById("total-companies"),
  statusDot: document.getElementById("status-dot"),
  datasetStatus: document.getElementById("dataset-status"),
  resultCount: document.getElementById("result-count"),
  summary: document.getElementById("results-summary"),
  grid: document.getElementById("results-grid"),
  empty: document.getElementById("empty-state"),
  emptyMessage: document.getElementById("empty-message"),
  loadMore: document.getElementById("load-more"),
  resultsSection: document.querySelector(".results-section"),
  toastRegion: document.getElementById("toast-region"),
};

let companies = [];
let visibleLimit = PAGE_SIZE;
let sourceName = "companies.csv";
let submittedQuery = "";
let hasSubmittedSearch = false;
let isSearchDirty = true;

// =========================================
// TOAST NOTIFICATIONS (replaces alert())
// =========================================
function showToast(message, kind = "info") {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.dataset.kind = kind;
  toast.textContent = message;
  elements.toastRegion.appendChild(toast);

  window.setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(8px)";
    toast.style.transition = "opacity 0.2s ease, transform 0.2s ease";
    window.setTimeout(() => toast.remove(), 220);
  }, 3200);
}

// =========================================
// DARK / LIGHT THEME
// =========================================
function getSavedTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "dark" || saved === "light") return saved;
  } catch (error) {
    // Ignore storage restrictions
  }
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";

  elements.themeToggle.innerHTML = isDark
    ? `<svg viewBox="0 0 24 24" aria-hidden="true">
         <circle cx="12" cy="12" r="4"/>
         <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>
       </svg>`
    : `<svg viewBox="0 0 24 24" aria-hidden="true">
         <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8a8.5 8.5 0 1 0 11.6 11.6Z"/>
       </svg>`;

  elements.themeToggle.setAttribute(
    "aria-label",
    isDark ? "Switch to light mode" : "Switch to dark mode",
  );
  elements.themeToggle.setAttribute("aria-pressed", String(isDark));
  elements.themeToggle.title = isDark
    ? "Switch to light mode"
    : "Switch to dark mode";

  if (elements.themeColorMeta) {
    elements.themeColorMeta.content = isDark ? "#080a0f" : "#f4f6fb";
  }

  try {
    localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
  } catch (error) {
    // Ignore storage restrictions
  }
}

// =========================================
// CSV PARSING
// =========================================
function parseCSV(text) {
  const rows = [];
  let row = [];
  let value = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    const next = text[i + 1];

    if (char === '"') {
      if (inQuotes && next === '"') {
        value += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      row.push(value);
      value = "";
    } else if ((char === "\n" || char === "\r") && !inQuotes) {
      if (char === "\r" && next === "\n") i += 1;
      row.push(value);
      if (row.some((cell) => cell.trim() !== "")) rows.push(row);
      row = [];
      value = "";
    } else {
      value += char;
    }
  }

  row.push(value);
  if (row.some((cell) => cell.trim() !== "")) rows.push(row);
  if (rows.length < 2) {
    throw new Error("The CSV file does not contain any company records.");
  }

  const headers = rows[0].map((header) =>
    header
      .replace(/^\uFEFF/, "")
      .trim()
      .toLowerCase(),
  );

  return rows
    .slice(1)
    .map((cells) => {
      const record = {};
      headers.forEach((header, index) => {
        record[header] = (cells[index] || "").trim();
      });
      return {
        company_number:
          record.company_number ||
          record.cin ||
          record.registration_number ||
          "",
        name: record.name || record.company_name || "",
        old_name:
          record.old_name || record.previous_name || record.former_name || "",
        state: record.state || record.registered_state || "",
        incorporated:
          record.incorporated ||
          record.date_of_incorporation ||
          record.incorporation_date ||
          "",
        status: record.status || record.company_status || "",
        paid_up_capital_inr:
          record.paid_up_capital_inr || record.paid_up_capital || "",
      };
    })
    .filter((company) => company.name || company.company_number);
}

// =========================================
// FUZZY SEARCH & SCORING
// =========================================
function normalize(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function normalizeTokens(value) {
  const aliases = {
    pvt: "private",
    ltd: "limited",
    co: "company",
    corp: "corporation",
  };
  return normalize(value)
    .split(" ")
    .filter(Boolean)
    .map((token) => aliases[token] || token);
}

function compact(value) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  if (Math.abs(a.length - b.length) > Math.max(a.length, b.length) * 0.55) {
    return Math.max(a.length, b.length);
  }

  let previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i += 1) {
    const current = [i];
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      current[j] = Math.min(
        current[j - 1] + 1,
        previous[j] + 1,
        previous[j - 1] + cost,
      );
    }
    previous = current;
  }
  return previous[b.length];
}

function similarity(a, b) {
  if (!a || !b) return 0;
  return 1 - levenshtein(a, b) / Math.max(a.length, b.length);
}

function scoreField(query, fieldValue, fieldWeight = 1) {
  const field = normalize(fieldValue);
  if (!field) return 0;
  const queryText = normalize(query);
  if (!queryText) return 0;
  if (field === queryText) return 1200 * fieldWeight;
  if (field.includes(queryText)) {
    return (1000 + (queryText.length / field.length) * 30) * fieldWeight;
  }

  const queryCompact = compact(query);
  const fieldCompact = compact(fieldValue);
  if (queryCompact.length >= 5 && fieldCompact.includes(queryCompact)) {
    return 980 * fieldWeight;
  }

  const queryTokens = normalizeTokens(query);
  const fieldTokens = normalizeTokens(fieldValue);
  if (!queryTokens.length) return 0;

  const tokenScores = queryTokens.map((queryToken) => {
    let best = 0;
    for (const candidate of fieldTokens) {
      if (candidate === queryToken) return 1;
      if (queryToken.length < 4 || candidate.length < 4) continue;
      const score = similarity(queryToken, candidate);
      const threshold =
        Math.min(queryToken.length, candidate.length) <= 5 ? 0.7 : 0.62;
      if (score >= threshold && score > best) best = score;
    }
    return best;
  });

  if (tokenScores.some((score) => score === 0)) {
    if (queryTokens.length === 1 && queryTokens[0].length >= 5) {
      const best = Math.max(
        0,
        ...fieldTokens.map((token) => similarity(queryTokens[0], token)),
      );
      return best >= 0.64 ? (650 + best * 100) * fieldWeight : 0;
    }
    return 0;
  }

  const average =
    tokenScores.reduce((sum, score) => sum + score, 0) / tokenScores.length;
  return (700 + average * 160) * fieldWeight;
}

function getMatchScore(company, query) {
  if (!query.trim()) return 1;
  return Math.max(
    scoreField(query, company.name, 1),
    scoreField(query, company.old_name, 0.97),
    scoreField(query, company.company_number, 1.04),
  );
}

// =========================================
// FORMATTING & RENDERING
// =========================================
function escapeHTML(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[char],
  );
}

function formatDate(value) {
  if (!value) return "Not listed";
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

function formatCurrency(value) {
  const number = Number(String(value || "").replace(/[,₹\s]/g, ""));
  if (!Number.isFinite(number) || !value) return "Not listed";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(number);
}

function statusClass(status) {
  const key = normalize(status).replace(/ /g, "-");
  if (key === "active") return "status-active";
  if (key === "strike-off") return "status-strike-off";
  if (key === "amalgamated") return "status-amalgamated";
  if (key === "under-liquidation") return "status-under-liquidation";
  return "status-other";
}

function fillFilters() {
  const states = [
    ...new Set(companies.map((c) => c.state).filter(Boolean)),
  ].sort((a, b) => a.localeCompare(b));
  const statuses = [
    ...new Set(companies.map((c) => c.status).filter(Boolean)),
  ].sort((a, b) => a.localeCompare(b));

  elements.state.innerHTML =
    '<option value="">All states</option>' +
    states
      .map(
        (value) =>
          `<option value="${escapeHTML(value)}">${escapeHTML(value)}</option>`,
      )
      .join("");

  elements.status.innerHTML =
    '<option value="">All statuses</option>' +
    statuses
      .map(
        (value) =>
          `<option value="${escapeHTML(value)}">${escapeHTML(value)}</option>`,
      )
      .join("");
}

function renderCard(company, index) {
  const oldName = company.old_name
    ? `<p class="old-name"><strong>Previously:</strong> ${escapeHTML(company.old_name)}</p>`
    : "";

  return `
    <article class="company-card" style="animation-delay:${Math.min(index * 24, 240)}ms">
      <div class="card-topline">
        <h3 class="company-name">${escapeHTML(company.name || "Name not listed")}</h3>
        <span class="status-badge ${statusClass(company.status)}">${escapeHTML(company.status || "Status not listed")}</span>
      </div>
      ${oldName}
      <div class="company-number-row">
        <span class="company-number-label">COMPANY NO.</span>
        <span class="company-number">${escapeHTML(company.company_number || "Not listed")}</span>
        ${
          company.company_number
            ? `<button class="copy-button" type="button" data-copy="${escapeHTML(company.company_number)}" aria-label="Copy company number" title="Copy company number">
                 <svg viewBox="0 0 24 24" aria-hidden="true">
                   <rect x="8" y="8" width="12" height="12" rx="2"/>
                   <path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/>
                 </svg>
               </button>`
            : ""
        }
      </div>
      <div class="card-details">
        <div class="detail-item">
          <span class="detail-label">Registered state</span>
          <span class="detail-value">${escapeHTML(company.state || "Not listed")}</span>
        </div>
        <div class="detail-item">
          <span class="detail-label">Incorporated</span>
          <span class="detail-value">${escapeHTML(formatDate(company.incorporated))}</span>
        </div>
        <div class="detail-item">
          <span class="detail-label">Paid-up capital</span>
          <span class="detail-value">${escapeHTML(formatCurrency(company.paid_up_capital_inr))}</span>
        </div>
      </div>
    </article>`;
}

function getFilteredCompanies() {
  const query = submittedQuery;
  const selectedState = elements.state.value;
  const selectedStatus = elements.status.value;

  return companies
    .map((company) => ({ company, score: getMatchScore(company, query) }))
    .filter((item) => item.score > 0)
    .filter((item) => !selectedState || item.company.state === selectedState)
    .filter((item) => !selectedStatus || item.company.status === selectedStatus)
    .sort((a, b) => {
      if (query && b.score !== a.score) return b.score - a.score;
      return a.company.name.localeCompare(b.company.name);
    })
    .map((item) => item.company);
}

function setSearchFeedback(message = "", kind = "info") {
  elements.searchFeedback.textContent = message;
  if (message) {
    elements.searchFeedback.dataset.kind = kind;
    elements.searchFeedback.hidden = false;
  } else {
    elements.searchFeedback.hidden = true;
    delete elements.searchFeedback.dataset.kind;
  }
}

function renderSearchPrompt() {
  const pendingSearch = hasSubmittedSearch && isSearchDirty;
  elements.resultsSection.setAttribute("aria-busy", "false");
  elements.resultCount.textContent = "Ready";
  elements.summary.textContent = pendingSearch
    ? "Your updated search has not been submitted yet."
    : `Search ${companies.length.toLocaleString("en-IN")} company records to find matching companies.`;

  elements.grid.innerHTML = "";
  elements.grid.hidden = true;
  elements.empty.hidden = false;
  elements.empty.querySelector("h3").textContent = "Ready to search";
  elements.emptyMessage.textContent = pendingSearch
    ? "Click Search or press Enter to view the updated company results."
    : "Enter a company name, previous name, or company number, then click Search or press Enter.";

  elements.empty.querySelector(".try-next").hidden = true;
  elements.emptyReset.hidden = true;
  elements.loadDemo.hidden = true;
  elements.loadMore.hidden = true;
  elements.clearSearch.hidden = !elements.search.value;
}

function render() {
  if (!companies.length) return;
  if (!hasSubmittedSearch || isSearchDirty) {
    renderSearchPrompt();
    return;
  }

  const filtered = getFilteredCompanies();
  const shown = filtered.slice(0, visibleLimit);
  const hasFilters = Boolean(elements.state.value || elements.status.value);

  elements.resultsSection.setAttribute("aria-busy", "false");
  elements.resultCount.textContent = filtered.length.toLocaleString("en-IN");

  const filterText = hasFilters ? " after applying the selected filters" : "";
  elements.summary.textContent =
    `Showing ${shown.length.toLocaleString("en-IN")} of ` +
    `${filtered.length.toLocaleString("en-IN")} matching ` +
    `${filtered.length === 1 ? "company" : "companies"} ` +
    `for "${submittedQuery}"${filterText}.`;

  elements.grid.innerHTML = shown.map(renderCard).join("");
  elements.empty.hidden = filtered.length !== 0;
  elements.grid.hidden = filtered.length === 0;
  elements.loadMore.hidden = filtered.length <= shown.length;
  elements.loadMore.textContent = `Load more companies (${(filtered.length - shown.length).toLocaleString("en-IN")} remaining) ↓`;
  elements.clearSearch.hidden = !elements.search.value;

  if (filtered.length === 0) {
    elements.empty.querySelector("h3").textContent =
      "No matching companies found";
    elements.emptyMessage.textContent =
      "We couldn't find a matching company. Please check the spelling or try broadening your filters.";
    elements.empty.querySelector(".try-next").hidden = false;
    elements.emptyReset.hidden = false;
    elements.loadDemo.hidden = true;
  }
}

function resetFilters() {
  elements.state.value = "";
  elements.status.value = "";
  visibleLimit = PAGE_SIZE;
  render();
}

function clearSearchAndFilters() {
  elements.search.value = "";
  elements.state.value = "";
  elements.status.value = "";
  submittedQuery = "";
  hasSubmittedSearch = false;
  isSearchDirty = true;
  visibleLimit = PAGE_SIZE;
  setSearchFeedback("");
  render();
  elements.search.focus();
}

function setCompanies(text, fileName) {
  const parsed = parseCSV(text);
  if (!parsed.length) {
    throw new Error("No company records were found in this CSV file.");
  }

  companies = parsed;
  sourceName = fileName || "companies.csv";
  elements.search.value = "";
  elements.state.value = "";
  elements.status.value = "";
  submittedQuery = "";
  hasSubmittedSearch = false;
  isSearchDirty = true;
  visibleLimit = PAGE_SIZE;
  setSearchFeedback("");

  elements.total.textContent = companies.length.toLocaleString("en-IN");
  elements.datasetStatus.textContent = `Loaded from ${sourceName}`;
  elements.statusDot.classList.remove("is-idle");
  elements.loadDemo.hidden = true;
  fillFilters();
  render();
}

async function loadDefaultCSV() {
  try {
    const response = await fetch("./companies.csv");
    if (!response.ok) throw new Error("Could not load companies.csv.");
    const text = await response.text();
    setCompanies(text, "companies.csv");
  } catch (error) {
    elements.resultsSection.setAttribute("aria-busy", "false");
    elements.total.textContent = "—";
    elements.datasetStatus.textContent = "CSV not loaded";
    elements.statusDot.classList.add("is-idle");
    elements.resultCount.textContent = "Unavailable";
    elements.summary.textContent =
      "Select a CSV file or load the sample dataset to start searching.";
    elements.grid.hidden = true;
    elements.empty.hidden = false;
    elements.empty.querySelector("h3").textContent =
      "No company CSV loaded yet";
    elements.emptyMessage.textContent =
      "Keep companies.csv in the same folder as index.html, use “Replace CSV” above, or try the built-in sample dataset.";
    elements.empty.querySelector(".try-next").hidden = true;
    elements.emptyReset.hidden = true;
    elements.loadDemo.hidden = false;
  }
}

// =========================================
// EVENT LISTENERS
// =========================================
elements.search.addEventListener("beforeinput", (event) => {
  if (!event.inputType?.startsWith("insert")) return;
  if (typeof event.data !== "string") return;

  const start = elements.search.selectionStart ?? elements.search.value.length;
  const end = elements.search.selectionEnd ?? elements.search.value.length;
  const nextLength =
    elements.search.value.length - (end - start) + event.data.length;

  if (nextLength > MAX_SEARCH_LENGTH) {
    event.preventDefault();
    setSearchFeedback(
      "Search is limited to 150 characters. Please shorten your query.",
      "error",
    );
  }
});

elements.search.addEventListener("paste", (event) => {
  const pastedText = event.clipboardData?.getData("text/plain") || "";
  const start = elements.search.selectionStart ?? elements.search.value.length;
  const end = elements.search.selectionEnd ?? elements.search.value.length;
  const nextLength =
    elements.search.value.length - (end - start) + pastedText.length;

  if (nextLength > MAX_SEARCH_LENGTH) {
    event.preventDefault();
    setSearchFeedback(
      "Search is limited to 150 characters. Please shorten your query.",
      "error",
    );
  }
});

elements.search.addEventListener("input", () => {
  isSearchDirty = true;
  elements.clearSearch.hidden = !elements.search.value;

  if (elements.search.value.length > MAX_SEARCH_LENGTH) {
    elements.search.value = elements.search.value.slice(0, MAX_SEARCH_LENGTH);
    setSearchFeedback(
      "Search is limited to 150 characters. Please shorten your query.",
      "error",
    );
  } else if (hasSubmittedSearch) {
    setSearchFeedback(
      "Search text changed. Click Search or press Enter to update results.",
      "info",
    );
  } else {
    setSearchFeedback("");
  }

  render();
});

elements.searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!companies.length) {
    showToast("Please load a CSV file or sample dataset first.", "error");
    return;
  }

  const rawQuery = elements.search.value;
  const query = rawQuery.trim();

  if (rawQuery.length > MAX_SEARCH_LENGTH) {
    setSearchFeedback(
      "Search is limited to 150 characters. Please shorten your query.",
      "error",
    );
    return;
  }

  if (!query) {
    submittedQuery = "";
    hasSubmittedSearch = false;
    isSearchDirty = true;
    visibleLimit = PAGE_SIZE;
    render();
    setSearchFeedback("Please enter a company name to search.", "error");
    elements.search.focus();
    return;
  }

  submittedQuery = query;
  hasSubmittedSearch = true;
  isSearchDirty = false;
  visibleLimit = PAGE_SIZE;
  setSearchFeedback("");
  render();
});

elements.clearSearch.addEventListener("click", () => {
  elements.search.value = "";
  submittedQuery = "";
  hasSubmittedSearch = false;
  isSearchDirty = true;
  visibleLimit = PAGE_SIZE;
  setSearchFeedback("");
  render();
  elements.search.focus();
});

function handleFilterChange() {
  visibleLimit = PAGE_SIZE;
  render();
}

elements.state.addEventListener("change", handleFilterChange);
elements.status.addEventListener("change", handleFilterChange);
elements.reset.addEventListener("click", resetFilters);
elements.emptyReset.addEventListener("click", clearSearchAndFilters);

elements.loadDemo.addEventListener("click", () => {
  try {
    setCompanies(SAMPLE_CSV, "sample-companies.csv");
    showToast("Sample dataset loaded (6 companies).", "success");
    elements.search.focus();
  } catch (error) {
    showToast(`Unable to load sample dataset: ${error.message}`, "error");
  }
});

// Fixed duplicate listener: increments by PAGE_SIZE once per click
elements.loadMore.addEventListener("click", () => {
  visibleLimit += PAGE_SIZE;
  render();
});

elements.grid.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-copy]");
  if (!button) return;

  const value = button.dataset.copy;
  const originalIcon = button.dataset.originalIcon || button.innerHTML;
  button.dataset.originalIcon = originalIcon;

  try {
    await navigator.clipboard.writeText(value);
    button.innerHTML = '<span aria-hidden="true">✓</span>';
    button.classList.add("copied");
    button.setAttribute("aria-label", "Company number copied");
    button.title = "Copied";
    showToast("Company number copied to clipboard.", "success");

    window.clearTimeout(button.copyResetTimer);
    button.copyResetTimer = window.setTimeout(() => {
      button.innerHTML = originalIcon;
      button.classList.remove("copied");
      button.setAttribute("aria-label", "Copy company number");
      button.title = "Copy company number";
      delete button.dataset.originalIcon;
      delete button.copyResetTimer;
    }, 1300);
  } catch (error) {
    showToast("Copy is not available in this browser.", "error");
  }
});

elements.upload.addEventListener("change", async (event) => {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  try {
    const text = await file.text();
    setCompanies(text, file.name);
    showToast(
      `Loaded ${companies.length.toLocaleString("en-IN")} records from ${file.name}.`,
      "success",
    );
  } catch (error) {
    showToast(`Unable to read this CSV: ${error.message}`, "error");
  } finally {
    elements.upload.value = "";
  }
});

elements.themeToggle.addEventListener("click", () => {
  const currentTheme = document.documentElement.dataset.theme;
  applyTheme(currentTheme === "dark" ? "light" : "dark");
});

// Initialize
applyTheme(getSavedTheme());
const footerYear = document.getElementById("footer-year");
if (footerYear) {
  footerYear.textContent = new Date().getFullYear();
}
loadDefaultCSV();

**File: `Pasted text (3)(2).txt`**

/* =========================================
   DESIGN TOKENS & RESET
========================================= */
:root {
  --page: #f4f6fb;
  --surface: #ffffff;
  --surface-elevated: #ffffff;
  --surface-soft: #f7f9fd;
  --surface-muted: #eff3fa;

  --ink: #111827;
  --ink-secondary: #374151;
  --muted: #5f6c85;
  --muted-light: #8995ab;

  --line: #e4e9f2;
  --line-strong: #cfd8e7;

  --accent: #4355e8;
  --accent-dark: #3142cb;
  --accent-soft: #eef1ff;
  --accent-glow: rgba(67, 85, 232, 0.16);

  --green: #0f7a55;
  --green-soft: #e6f7f0;
  --green-border: #bfead8;

  --amber: #a85f0a;
  --amber-soft: #fff6e6;
  --amber-border: #f8deaa;

  --red: #be3636;
  --red-soft: #fff0f0;
  --red-border: #f7c9c9;

  --violet: #6d42c7;
  --violet-soft: #f3eefe;
  --violet-border: #dcccf9;

  --shadow-sm: 0 2px 8px rgba(17, 24, 39, 0.04);
  --shadow-md: 0 10px 30px rgba(24, 39, 75, 0.06);
  --shadow-lg: 0 18px 46px rgba(24, 39, 75, 0.09);

  --radius-sm: 9px;
  --radius-md: 14px;
  --radius-lg: 20px;
}

html[data-theme="dark"] {
  color-scheme: dark;

  --page: #080a0f;
  --surface: #0f131c;
  --surface-elevated: #141925;
  --surface-soft: #151b28;
  --surface-muted: #1b2232;

  --ink: #f3f6fc;
  --ink-secondary: #d4dceb;
  --muted: #93a0b8;
  --muted-light: #6b7891;

  --line: #20283a;
  --line-strong: #2e3952;

  --accent: #7386ff;
  --accent-dark: #5b70f5;
  --accent-soft: rgba(115, 134, 255, 0.14);
  --accent-glow: rgba(115, 134, 255, 0.22);

  --green: #34d399;
  --green-soft: rgba(52, 211, 153, 0.12);
  --green-border: rgba(52, 211, 153, 0.28);

  --amber: #fbbf24;
  --amber-soft: rgba(251, 191, 36, 0.12);
  --amber-border: rgba(251, 191, 36, 0.28);

  --red: #f87171;
  --red-soft: rgba(248, 113, 113, 0.12);
  --red-border: rgba(248, 113, 113, 0.28);

  --violet: #a78bfa;
  --violet-soft: rgba(167, 139, 250, 0.12);
  --violet-border: rgba(167, 139, 250, 0.28);

  --shadow-sm: 0 2px 10px rgba(0, 0, 0, 0.28);
  --shadow-md: 0 12px 32px rgba(0, 0, 0, 0.42);
  --shadow-lg: 0 20px 52px rgba(0, 0, 0, 0.55);
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
  background-color: var(--page);
  background-image:
    radial-gradient(
      ellipse 70% 420px at 50% -80px,
      rgba(67, 85, 232, 0.085),
      transparent 70%
    ),
    radial-gradient(
      ellipse 40% 260px at 88% 40px,
      rgba(118, 84, 181, 0.055),
      transparent 70%
    );
  color: var(--ink);
  font-family:
    "DM Sans",
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    sans-serif;
  font-size: 15px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  transition:
    background-color 0.25s ease,
    color 0.25s ease;
}

html[data-theme="dark"] body {
  background-image:
    radial-gradient(
      ellipse 70% 440px at 50% -80px,
      rgba(115, 134, 255, 0.12),
      transparent 72%
    ),
    radial-gradient(
      ellipse 45% 280px at 85% 30px,
      rgba(167, 139, 250, 0.07),
      transparent 70%
    );
}

button,
input,
select {
  font: inherit;
}

button,
select,
label {
  -webkit-tap-highlight-color: transparent;
}

button:focus-visible,
input:focus-visible,
select:focus-visible,
a:focus-visible,
.upload-button:focus-within {
  outline: 3px solid var(--accent-glow);
  outline-offset: 2px;
}

h1,
h2,
h3,
p {
  margin-top: 0;
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* =========================================
   STICKY HEADER / TOPBAR
========================================= */
.topbar {
  position: sticky;
  top: 0;
  z-index: 1000;
  height: 68px;
  padding: 0 max(28px, calc((100vw - 1180px) / 2));
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid rgba(228, 233, 242, 0.85);
  background: rgba(255, 255, 255, 0.82);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  transition:
    background-color 0.25s ease,
    border-color 0.25s ease;
}

html[data-theme="dark"] .topbar {
  border-bottom-color: rgba(32, 40, 58, 0.85);
  background: rgba(8, 10, 15, 0.78);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 11px;
  text-decoration: none;
  color: inherit;
}

.brand-mark {
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border-radius: 11px;
  background: linear-gradient(135deg, #4f62f5 0%, #3748d1 100%);
  color: #ffffff;
  font-family: "Manrope", sans-serif;
  font-size: 19px;
  font-weight: 800;
  box-shadow: 0 6px 16px rgba(67, 85, 232, 0.28);
}

.brand-name {
  font-family: "Manrope", sans-serif;
  font-size: 17px;
  letter-spacing: -0.6px;
  font-weight: 800;
}

.brand-name span {
  color: var(--accent);
}

.topbar-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.theme-toggle {
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  border: 1px solid var(--line);
  border-radius: 10px;
  color: var(--ink-secondary);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
  cursor: pointer;
  transition:
    border-color 0.18s ease,
    background-color 0.18s ease,
    color 0.18s ease,
    transform 0.15s ease;
}

.theme-toggle svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.theme-toggle:hover {
  border-color: var(--line-strong);
  background: var(--accent-soft);
  color: var(--accent);
  transform: translateY(-1px);
}

.upload-button {
  height: 38px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 0 14px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--surface);
  color: var(--ink-secondary);
  font-size: 12.5px;
  font-weight: 700;
  box-shadow: var(--shadow-sm);
  cursor: pointer;
  transition:
    border-color 0.18s ease,
    background-color 0.18s ease,
    color 0.18s ease,
    transform 0.15s ease;
}

.upload-button:hover {
  border-color: var(--line-strong);
  background: var(--accent-soft);
  color: var(--accent);
  transform: translateY(-1px);
}

.upload-button svg {
  width: 15px;
  height: 15px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.85;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* =========================================
   MAIN SHELL & HERO
========================================= */
.page-shell {
  width: min(1180px, calc(100% - 56px));
  margin: 0 auto;
  flex: 1 0 auto;
}

.hero {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
  padding: 56px 0 36px;
}

.hero-copy {
  max-width: 700px;
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  margin-bottom: 16px;
  padding: 5px 12px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
  box-shadow: var(--shadow-sm);
  color: var(--accent);
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 1.4px;
}

.eyebrow-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
}

h1 {
  margin-bottom: 14px;
  font-family: "Manrope", sans-serif;
  font-size: clamp(34px, 4.4vw, 50px);
  line-height: 1.1;
  letter-spacing: -2.2px;
  font-weight: 800;
  color: var(--ink);
}

h1 span {
  background: linear-gradient(120deg, #4355e8 0%, #6e52d8 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

html[data-theme="dark"] h1 span {
  background: linear-gradient(120deg, #7d90ff 0%, #b197fc 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-description {
  max-width: 590px;
  margin-bottom: 0;
  color: var(--muted);
  font-size: 15.5px;
  line-height: 1.72;
}

.dataset-card {
  width: 268px;
  flex: 0 0 268px;
  padding: 20px 21px 17px;
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  background: var(--surface);
  box-shadow: var(--shadow-md);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.dataset-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.dataset-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}

.dataset-icon {
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border-radius: 11px;
  background: var(--accent-soft);
  color: var(--accent);
}

.dataset-icon svg {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.dataset-badge {
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--surface-muted);
  color: var(--muted);
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.3px;
}

.dataset-number {
  font-family: "Manrope", sans-serif;
  font-size: 30px;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -1px;
  color: var(--ink);
}

.dataset-label {
  margin-top: 4px;
  color: var(--muted);
  font-size: 12.5px;
}

.dataset-divider {
  height: 1px;
  margin: 15px 0 12px;
  background: var(--line);
}

.dataset-foot {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--muted);
  font-size: 11.5px;
  font-weight: 600;
  overflow-wrap: anywhere;
}

.indicator-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  display: inline-block;
  background: #14b87d;
  box-shadow: 0 0 0 3px rgba(20, 184, 125, 0.16);
  flex: 0 0 auto;
}

.indicator-dot.is-idle {
  background: #f59e0b;
  box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.18);
}

/* =========================================
   SEARCH & FILTER PANEL
========================================= */
.search-panel {
  scroll-margin-top: 90px;
  padding: 26px 28px 22px;
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  background: var(--surface);
  box-shadow: var(--shadow-md);
}

.search-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
  color: var(--ink);
  font-size: 14.5px;
  font-weight: 700;
}

.search-label-tip {
  color: var(--muted-light);
  font-size: 12px;
  font-weight: 500;
}

.search-box {
  min-height: 58px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 6px 7px 6px 16px;
  border: 1.5px solid var(--line-strong);
  border-radius: 13px;
  background: var(--surface-soft);
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease,
    box-shadow 0.2s ease;
}

.search-box:focus-within {
  border-color: var(--accent);
  background: var(--surface);
  box-shadow: 0 0 0 4px var(--accent-glow);
}

.search-icon {
  width: 20px;
  height: 20px;
  flex: 0 0 auto;
  fill: none;
  stroke: var(--muted-light);
  stroke-width: 1.9;
  stroke-linecap: round;
  transition: stroke 0.2s ease;
}

.search-box:focus-within .search-icon {
  stroke: var(--accent);
}

.search-box input {
  flex: 1 1 auto;
  min-width: 0;
  padding: 12px 0;
  border: 0;
  outline: 0;
  color: var(--ink);
  background: transparent;
  font-size: 14.5px;
}

.search-box input::placeholder {
  color: var(--muted-light);
}

.search-box input[type="search"]::-webkit-search-cancel-button {
  -webkit-appearance: none;
  appearance: none;
  display: none;
}

.clear-search {
  width: 29px;
  height: 29px;
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  border: 0;
  border-radius: 8px;
  color: var(--muted);
  background: var(--surface-muted);
  font-size: 12px;
  cursor: pointer;
  transition:
    color 0.15s ease,
    background-color 0.15s ease;
}

.clear-search:hover {
  color: var(--accent);
  background: var(--accent-soft);
}

.search-submit {
  height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex: 0 0 auto;
  padding: 0 20px;
  border: 0;
  border-radius: 10px;
  color: #ffffff;
  background: linear-gradient(135deg, #4b5ef0 0%, #3647ce 100%);
  font-size: 13px;
  font-weight: 700;
  white-space: nowrap;
  box-shadow: 0 4px 12px rgba(67, 85, 232, 0.28);
  cursor: pointer;
  transition:
    transform 0.15s ease,
    box-shadow 0.18s ease,
    filter 0.18s ease;
}

.search-submit svg {
  width: 15px;
  height: 15px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.1;
  stroke-linecap: round;
}

.search-submit:hover {
  filter: brightness(1.06);
  box-shadow: 0 6px 18px rgba(67, 85, 232, 0.36);
  transform: translateY(-1px);
}

.search-submit:active {
  transform: translateY(0);
}

.search-feedback {
  margin: 10px 0 0 2px;
  padding: 8px 12px;
  border-radius: 9px;
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.5;
}

.search-feedback[data-kind="error"] {
  color: var(--red);
  background: var(--red-soft);
  border: 1px solid var(--red-border);
}

.search-feedback[data-kind="info"] {
  color: var(--accent);
  background: var(--accent-soft);
  border: 1px solid rgba(67, 85, 232, 0.18);
}

.search-feedback[hidden] {
  display: none;
}

.search-hint {
  margin: 10px 0 20px 2px;
  color: var(--muted-light);
  font-size: 12.5px;
}

.filter-row {
  display: flex;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 14px;
  padding-top: 16px;
  border-top: 1px solid var(--line);
}

.filter-group {
  flex: 1 1 200px;
  max-width: 255px;
}

.filter-group label {
  display: block;
  margin-bottom: 6px;
  color: var(--muted);
  font-size: 11.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.45px;
}

.select-wrap {
  position: relative;
}

.select-wrap select {
  width: 100%;
  height: 41px;
  appearance: none;
  padding: 0 36px 0 13px;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
  outline: none;
  color: var(--ink);
  background: var(--surface-soft);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition:
    border-color 0.18s ease,
    background-color 0.18s ease;
}

.select-wrap select:hover {
  border-color: var(--accent);
}

.select-wrap select:focus {
  border-color: var(--accent);
  background: var(--surface);
}

.select-wrap svg {
  position: absolute;
  top: 13px;
  right: 12px;
  width: 15px;
  height: 15px;
  pointer-events: none;
  fill: none;
  stroke: var(--muted);
  stroke-width: 1.9;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.reset-button {
  height: 41px;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 0 14px;
  border: 1px solid transparent;
  border-radius: 10px;
  color: var(--muted);
  background: transparent;
  font-size: 12.5px;
  font-weight: 700;
  cursor: pointer;
  transition:
    color 0.15s ease,
    background-color 0.15s ease,
    border-color 0.15s ease;
}

.reset-button:hover {
  color: var(--accent);
  background: var(--accent-soft);
  border-color: rgba(67, 85, 232, 0.15);
}

.reset-button svg {
  width: 15px;
  height: 15px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.9;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* =========================================
   RESULTS SECTION & CARDS
========================================= */
.results-section {
  padding: 36px 0 10px;
}

.results-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 18px;
}

.results-title-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.results-heading h2 {
  margin: 0;
  font-family: "Manrope", sans-serif;
  font-size: 21px;
  font-weight: 800;
  letter-spacing: -0.5px;
}

.result-count {
  padding: 4px 10px;
  border-radius: 999px;
  color: var(--accent);
  background: var(--accent-soft);
  font-size: 12px;
  font-weight: 800;
}

.results-summary {
  margin: 5px 0 0;
  color: var(--muted);
  font-size: 13px;
}

.results-note {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 12px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
  color: var(--muted);
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}

.note-check {
  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  color: var(--green);
  background: var(--green-soft);
  font-size: 10px;
  font-weight: 800;
}

.results-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

@keyframes cardIn {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.company-card {
  position: relative;
  min-width: 0;
  padding: 20px 21px 18px;
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
  animation: cardIn 0.28s ease both;
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    border-color 0.18s ease;
}

.company-card:hover {
  transform: translateY(-2px);
  border-color: var(--accent);
  box-shadow: var(--shadow-md);
}

.card-topline {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.company-name {
  margin: 0;
  color: var(--ink);
  font-family: "Manrope", sans-serif;
  font-size: 15.5px;
  line-height: 1.4;
  font-weight: 800;
  letter-spacing: -0.25px;
  overflow-wrap: anywhere;
}

.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: 0 0 auto;
  max-width: 165px;
  padding: 4px 10px;
  border: 1px solid transparent;
  border-radius: 999px;
  font-size: 11px;
  line-height: 1.3;
  font-weight: 700;
  white-space: nowrap;
}

.status-badge::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}

.status-active {
  color: var(--green);
  background: var(--green-soft);
  border-color: var(--green-border);
}

.status-strike-off {
  color: var(--red);
  background: var(--red-soft);
  border-color: var(--red-border);
}

.status-amalgamated {
  color: var(--violet);
  background: var(--violet-soft);
  border-color: var(--violet-border);
}

.status-under-liquidation {
  color: var(--amber);
  background: var(--amber-soft);
  border-color: var(--amber-border);
}

.status-other {
  color: var(--muted);
  background: var(--surface-muted);
  border-color: var(--line);
}

.old-name {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin: 9px 0 0;
  padding: 4px 9px;
  border-radius: 7px;
  background: var(--violet-soft);
  color: var(--violet);
  font-size: 12px;
  overflow-wrap: anywhere;
}

.old-name strong {
  font-weight: 700;
}

.company-number-row {
  display: flex;
  align-items: center;
  gap: 9px;
  margin: 15px 0 15px;
  padding: 9px 11px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--surface-soft);
}

.company-number-label {
  color: var(--muted-light);
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.45px;
  white-space: nowrap;
}

.company-number {
  min-width: 0;
  color: var(--ink-secondary);
  font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;
  font-size: 12px;
  font-weight: 600;
  overflow-wrap: anywhere;
}

.copy-button {
  width: 28px;
  height: 28px;
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  margin-left: auto;
  border: 1px solid transparent;
  border-radius: 7px;
  color: var(--muted);
  background: transparent;
  cursor: pointer;
  transition:
    color 0.15s ease,
    background-color 0.15s ease,
    border-color 0.15s ease;
}

.copy-button:hover {
  color: var(--accent);
  background: var(--accent-soft);
  border-color: rgba(67, 85, 232, 0.18);
}

.copy-button svg {
  width: 14px;
  height: 14px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.copy-button.copied {
  color: var(--green);
  background: var(--green-soft);
  border-color: var(--green-border);
  font-size: 13px;
  font-weight: 800;
}

.card-details {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px 14px;
  padding-top: 13px;
  border-top: 1px solid var(--line);
}

.detail-item {
  min-width: 0;
}

.detail-label {
  display: block;
  margin-bottom: 3px;
  color: var(--muted-light);
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.4px;
  text-transform: uppercase;
}

.detail-value {
  display: block;
  color: var(--ink-secondary);
  font-size: 12.5px;
  font-weight: 600;
  overflow-wrap: anywhere;
}

/* =========================================
   EMPTY / READY / ERROR STATE
========================================= */
.empty-state {
  margin-top: 6px;
  padding: 50px 24px;
  border: 1.5px dashed var(--line-strong);
  border-radius: var(--radius-lg);
  background: var(--surface);
  text-align: center;
}

.empty-icon {
  width: 56px;
  height: 56px;
  display: grid;
  place-items: center;
  margin: 0 auto 16px;
  border-radius: 16px;
  color: var(--accent);
  background: var(--accent-soft);
}

.empty-icon svg {
  width: 26px;
  height: 26px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.empty-state h3 {
  margin-bottom: 7px;
  font-family: "Manrope", sans-serif;
  font-size: 20px;
  font-weight: 800;
  color: var(--ink);
}

.empty-state > p {
  max-width: 480px;
  margin: 0 auto 18px;
  color: var(--muted);
  font-size: 13.5px;
  line-height: 1.65;
}

.try-next {
  display: inline-block;
  padding: 15px 20px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--surface-soft);
  text-align: left;
}

.try-next strong {
  display: block;
  margin-bottom: 6px;
  color: var(--ink-secondary);
  font-size: 12px;
}

.try-next ul {
  margin: 0;
  padding-left: 18px;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.85;
}

.empty-actions {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 20px;
}

.primary-button {
  padding: 11px 18px;
  border: 0;
  border-radius: 10px;
  color: #ffffff;
  background: linear-gradient(135deg, #4b5ef0 0%, #3647ce 100%);
  font-size: 12.5px;
  font-weight: 700;
  box-shadow: 0 4px 14px rgba(67, 85, 232, 0.25);
  cursor: pointer;
  transition:
    transform 0.15s ease,
    filter 0.15s ease;
}

.primary-button:hover {
  filter: brightness(1.06);
  transform: translateY(-1px);
}

.secondary-button {
  padding: 10px 17px;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
  color: var(--ink-secondary);
  background: var(--surface);
  font-size: 12.5px;
  font-weight: 700;
  cursor: pointer;
  transition:
    border-color 0.15s ease,
    color 0.15s ease,
    background-color 0.15s ease;
}

.secondary-button:hover {
  border-color: var(--accent);
  color: var(--accent);
  background: var(--accent-soft);
}

.load-more-wrap {
  display: flex;
  justify-content: center;
  padding: 26px 0 4px;
}

.load-more-button {
  padding: 11px 22px;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
  color: var(--ink-secondary);
  background: var(--surface);
  font-size: 12.5px;
  font-weight: 700;
  box-shadow: var(--shadow-sm);
  cursor: pointer;
  transition:
    border-color 0.18s ease,
    color 0.18s ease,
    background-color 0.18s ease,
    transform 0.15s ease;
}

.load-more-button:hover {
  border-color: var(--accent);
  color: var(--accent);
  background: var(--accent-soft);
  transform: translateY(-1px);
}

/* =========================================
   TOAST NOTIFICATION
========================================= */
.toast-region {
  position: fixed;
  right: 22px;
  bottom: 22px;
  z-index: 2000;
  display: flex;
  flex-direction: column;
  gap: 10px;
  pointer-events: none;
}

.toast {
  max-width: 340px;
  padding: 12px 16px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--surface-elevated);
  color: var(--ink);
  font-size: 13px;
  font-weight: 600;
  box-shadow: var(--shadow-lg);
  pointer-events: auto;
  animation: toastIn 0.22s ease both;
}

.toast[data-kind="error"] {
  border-color: var(--red-border);
  color: var(--red);
}

.toast[data-kind="success"] {
  border-color: var(--green-border);
  color: var(--green);
}

@keyframes toastIn {
  from {
    opacity: 0;
    transform: translateY(12px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* =========================================
   FOOTER
========================================= */
.site-footer {
  width: 100%;
  margin-top: 64px;
  border-top: 1px solid var(--line);
  background: var(--surface);
  color: var(--muted);
}

.footer-inner {
  width: min(1180px, calc(100% - 56px));
  margin: 0 auto;
  padding: 48px 0 22px;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.5fr 0.85fr 1.15fr 1.25fr;
  gap: 40px;
}

.footer-logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: var(--ink);
}

.footer-logo-mark {
  width: 35px;
  height: 35px;
  display: grid;
  place-items: center;
  border-radius: 10px;
  background: linear-gradient(135deg, #4f62f5 0%, #3748d1 100%);
  color: #ffffff;
  font-family: "Manrope", sans-serif;
  font-size: 19px;
  font-weight: 800;
}

.footer-logo-name {
  font-family: "Manrope", sans-serif;
  font-size: 17px;
  font-weight: 800;
  letter-spacing: -0.6px;
}

.footer-logo-name span {
  color: var(--accent);
}

.footer-description {
  max-width: 295px;
  margin: 16px 0 20px;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.75;
}

.footer-socials {
  display: flex;
  align-items: center;
  gap: 10px;
}

.footer-social-link {
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--surface-soft);
  color: var(--muted);
  transition:
    border-color 0.18s ease,
    background-color 0.18s ease,
    color 0.18s ease,
    transform 0.15s ease;
}

.footer-social-link svg {
  width: 17px;
  height: 17px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.75;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.footer-social-link:hover {
  border-color: var(--accent);
  background: var(--accent-soft);
  color: var(--accent);
  transform: translateY(-2px);
}

.footer-column {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 11px;
}

.footer-column h3 {
  margin: 0 0 6px;
  color: var(--ink);
  font-family: "Manrope", sans-serif;
  font-size: 13px;
  font-weight: 800;
}

.footer-column > a,
.footer-link {
  color: var(--muted);
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.5;
  text-decoration: none;
  cursor: pointer;
  transition: color 0.16s ease;
}

.footer-column > a:hover,
.footer-link:hover {
  color: var(--accent);
}

.footer-column > p {
  margin: 0;
  color: var(--muted);
  font-size: 12.5px;
  line-height: 1.65;
}

.footer-column .footer-email {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  overflow-wrap: anywhere;
  color: var(--accent);
  font-size: 12.5px;
  font-weight: 700;
}

.footer-email svg {
  width: 16px;
  height: 16px;
  flex: 0 0 auto;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.75;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.footer-data-info {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  margin-top: 4px;
  padding: 11px 12px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--surface-soft);
  color: var(--muted);
  font-size: 11px;
  line-height: 1.55;
}

.footer-data-dot {
  width: 7px;
  height: 7px;
  flex: 0 0 auto;
  margin-top: 5px;
  border-radius: 50%;
  background: #14b87d;
}

.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 40px;
  padding-top: 20px;
  border-top: 1px solid var(--line);
}

.footer-bottom p {
  margin: 0;
  color: var(--muted-light);
  font-size: 12px;
}

.footer-copyright {
  font-weight: 600;
}

.footer-back-top {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--accent);
  font-size: 12px;
  font-weight: 700;
  text-decoration: none;
  transition: gap 0.18s ease;
}

.footer-back-top:hover {
  gap: 10px;
}

.footer-back-top svg {
  width: 15px;
  height: 15px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.9;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.noscript-message {
  margin: 20px;
  padding: 15px;
  border-radius: 10px;
  color: var(--red);
  background: var(--red-soft);
  text-align: center;
}

/* =========================================
   RESPONSIVE BREAKPOINTS
========================================= */
@media (max-width: 960px) {
  .card-details {
    grid-template-columns: 1fr 1fr;
  }

  .footer-grid {
    grid-template-columns: 1.3fr 1fr;
    gap: 32px 28px;
  }

  .footer-brand {
    grid-column: 1 / -1;
  }
}

@media (max-width: 760px) {
  .topbar {
    padding: 0 20px;
  }

  .page-shell {
    width: min(100% - 36px, 640px);
  }

  .hero {
    align-items: flex-start;
    flex-direction: column;
    gap: 24px;
    padding: 36px 0 26px;
  }

  h1 {
    font-size: clamp(32px, 8.2vw, 42px);
    letter-spacing: -1.6px;
  }

  .hero-description {
    font-size: 14px;
  }

  .dataset-card {
    width: 100%;
    flex: 0 0 auto;
  }

  .dataset-top {
    margin-bottom: 10px;
  }

  .search-panel {
    padding: 20px 18px 18px;
    border-radius: 16px;
  }

  .search-label-tip {
    display: none;
  }

  .search-box {
    gap: 8px;
    min-height: 54px;
    padding: 5px 6px 5px 12px;
  }

  .search-box input {
    font-size: 13.5px;
  }

  .search-submit {
    height: 40px;
    padding: 0 14px;
    font-size: 12px;
  }

  .filter-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }

  .filter-group {
    max-width: none;
  }

  .reset-button {
    grid-column: 1 / -1;
    justify-self: start;
    height: 36px;
    padding-left: 6px;
  }

  .results-section {
    padding-top: 28px;
  }

  .results-note {
    display: none;
  }

  .results-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .company-card {
    padding: 18px;
  }

  .footer-inner {
    width: min(100% - 36px, 640px);
    padding: 36px 0 20px;
  }

  .footer-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 28px 20px;
  }

  .footer-bottom {
    align-items: flex-start;
    flex-direction: column;
    gap: 10px;
    margin-top: 28px;
  }
}

@media (max-width: 420px) {
  .topbar {
    padding: 0 14px;
  }

  .brand-name {
    font-size: 15.5px;
  }

  .upload-button {
    padding: 0 10px;
    font-size: 11.5px;
  }

  .page-shell,
  .footer-inner {
    width: calc(100% - 28px);
  }

  .search-submit span {
    display: none;
  }

  .search-submit {
    padding: 0 12px;
  }

  .card-details {
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .footer-grid {
    grid-template-columns: 1fr;
  }
}

---

## Assistant

_Dec 23, 2026, 9:46 PM_

You can implement this using your existing `script.js` and `style.css`\. **You don't need to change `index.html`\.**

I've reviewed your latest attachments. Your current implementation already has\:

- Click-to-search functionality using `submittedQuery`\.  
- Fuzzy matching using `normalizeTokens()`, `similarity()` and `scoreField()`\.  
- Separate company name, previous name and company number fields in each result card. (Pasted text (2)(3).txt, lines 388–446)

We'll add highlighting on top of this existing logic without changing how companies are searched or ranked.

### Expected behavior

**Before highlighting**

**Reliance Industries Limited**

Previously: Reliance Commercial Finance Limited

COMPANY NO. U01132MH1973PLC019786

**Immediately after searching "Reliance"**

**Reliance Industries Limited**

Previously: Reliance Commercial Finance Limited

COMPANY NO. U01132MH1973PLC019786

After 3 seconds, highlighting disappears automatically.

The same functionality will work for searches using previous company names, company numbers, partial words and spelling mistakes.

## Step 1. Update `script.js` – Add highlight variables

Find these existing variables near the beginning of your JavaScript\:

```javascript
let companies = [];
let visibleLimit = PAGE_SIZE;
let sourceName = "companies.csv";
let submittedQuery = "";
let hasSubmittedSearch = false;
let isSearchDirty = true;
```

Add these two variables immediately below them\:

```javascript
// Search result highlighting
let searchHighlightTimer = null;
let searchHighlightActive = false;

const SEARCH_HIGHLIGHT_DURATION = 3000;
```

## Step 2. Add the highlighting functions

Find this function in your `script.js`\:

```javascript
function renderCard(company, index) {
```

**Immediately before it**, paste the following functions.

```javascript

// =========================================
// SEARCH MATCH HIGHLIGHTING
// =========================================

// Find matching words within a company field.
// Supports exact, partial, abbreviated and fuzzy matches.
function getTokenHighlightRanges(value, query) {
  const source = String(value ?? "");
  const queryTokens = normalizeTokens(query);

  if (!source || !queryTokens.length) return [];

  const fieldTokens = [];
  const tokenPattern = /[\p{L}\p{N}]+/gu;

  for (const match of source.matchAll(tokenPattern)) {
    const normalized = normalizeTokens(match[0])[0];

    if (normalized) {
      fieldTokens.push({
        token: normalized,
        start: match.index,
        end: match.index + match[0].length
      });
    }
  }

  const ranges = [];

  for (const queryToken of queryTokens) {

    // Exact or partial word matches
    const directMatches = fieldTokens.filter(item =>
      item.token === queryToken ||
      item.token.includes(queryToken)
    );

    if (directMatches.length) {
      ranges.push(...directMatches.map(item => ({
        start: item.start,
        end: item.end
      })));

      continue;
    }

    // Find the closest fuzzy-matched word
    let bestMatch = null;
    let bestScore = 0;

    for (const candidate of fieldTokens) {
      if (queryToken.length < 4 || candidate.token.length < 4) {
        continue;
      }

      const score = similarity(queryToken, candidate.token);

      const threshold =
        Math.min(queryToken.length, candidate.token.length) <= 5
          ? 0.70
          : 0.62;

      if (score >= threshold && score > bestScore) {
        bestScore = score;
        bestMatch = candidate;
      }
    }

    // Match the single-word fuzzy fallback used by scoreField()
    if (
      !bestMatch &&
      queryTokens.length === 1 &&
      queryToken.length >= 5
    ) {
      for (const candidate of fieldTokens) {
        const score = similarity(queryToken, candidate.token);

        if (score >= 0.64 && score > bestScore) {
          bestScore = score;
          bestMatch = candidate;
        }
      }
    }

    if (bestMatch) {
      ranges.push({
        start: bestMatch.start,
        end: bestMatch.end
      });
    }
  }

  return mergeHighlightRanges(ranges);
}

// Find partial matches inside company numbers.
// For example, searching 312456 highlights only those digits.
function getCompactHighlightRanges(value, query) {
  const source = String(value ?? "");

  const compactQuery = normalize(query).replace(/[^a-z0-9]/g, "");

  if (!source || !compactQuery) return [];

  let compactSource = "";
  const positions = [];

  for (let index = 0; index < source.length;) {
    const character = String.fromCodePoint(
      source.codePointAt(index)
    );

    const start = index;
    const end = index + character.length;

    const normalized = character
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();

    for (const char of normalized) {
      if (/[a-z0-9]/.test(char)) {
        compactSource += char;
        positions.push({ start, end });
      }
    }

    index = end;
  }

  const ranges = [];
  let fromIndex = 0;

  while (fromIndex < compactSource.length) {
    const foundIndex = compactSource.indexOf(
      compactQuery,
      fromIndex
    );

    if (foundIndex === -1) break;

    const first = positions[foundIndex];
    const last = positions[foundIndex + compactQuery.length - 1];

    ranges.push({
      start: first.start,
      end: last.end
    });

    fromIndex = foundIndex + compactQuery.length;
  }

  return mergeHighlightRanges(ranges);
}

// Merge overlapping highlight ranges
function mergeHighlightRanges(ranges) {
  if (!ranges.length) return [];

  const sorted = [...ranges].sort(
    (a, b) => a.start - b.start
  );

  const merged = [sorted[0]];

  for (let i = 1; i < sorted.length; i++) {
    const current = sorted[i];
    const previous = merged[merged.length - 1];

    if (current.start < previous.end) {
      previous.end = Math.max(previous.end, current.end);
    } else {
      merged.push({ ...current });
    }
  }

  return merged;
}

// Safely highlight matching text without injecting raw CSV content
function highlightText(value, query, isCompanyNumber = false) {
  const source = String(value ?? "");

  if (!searchHighlightActive || !query) {
    return escapeHTML(source);
  }

  const ranges = isCompanyNumber
    ? getCompactHighlightRanges(source, query)
    : getTokenHighlightRanges(source, query);

  if (!ranges.length) {
    return escapeHTML(source);
  }

  let result = "";
  let lastIndex = 0;

  for (const range of ranges) {
    result += escapeHTML(
      source.slice(lastIndex, range.start)
    );

    result += `<mark class="search-highlight">${
      escapeHTML(source.slice(range.start, range.end))
    }</mark>`;

    lastIndex = range.end;
  }

  result += escapeHTML(source.slice(lastIndex));

  return result;
}

// Remove highlighting after the specified duration
function removeSearchHighlightMarkup() {
  elements.grid
    .querySelectorAll(".search-highlight")
    .forEach(mark => {
      mark.replaceWith(
        document.createTextNode(mark.textContent || "")
      );
    });
}

// Stop an existing highlighting timer
function stopSearchHighlight() {
  window.clearTimeout(searchHighlightTimer);

  searchHighlightTimer = null;
  searchHighlightActive = false;

  removeSearchHighlightMarkup();
}

// Start a fresh three-second highlighting period
function startSearchHighlight() {
  window.clearTimeout(searchHighlightTimer);

  searchHighlightActive = true;

  // Render cards with highlighted matching words
  render();

  searchHighlightTimer = window.setTimeout(() => {
    searchHighlightActive = false;

    removeSearchHighlightMarkup();

    searchHighlightTimer = null;
  }, SEARCH_HIGHLIGHT_DURATION);
}
```

**What these functions do\:**

- `getTokenHighlightRanges()` identifies exact, partial and fuzzy-matched words.  
- `getCompactHighlightRanges()` handles partial company number searches.  
- `mergeHighlightRanges()` prevents overlapping highlights.  
- `highlightText()` safely generates the highlighted HTML.  
- `startSearchHighlight()` starts the three-second timer.  
- `stopSearchHighlight()` clears highlighting when a search is changed or reset.

The fuzzy matching thresholds follow your existing search implementation, so you don't need to change `scoreField()` or `similarity()`\.

## Step 3. Update `renderCard()`

Find your existing `renderCard(company, index)` function and **replace the entire function** with this updated version.

This is where we actually apply highlighting to the company name, previous name and company number.

```javascript

function renderCard(company, index) {
  const highlightQuery = searchHighlightActive
    ? submittedQuery
    : "";

  const companyName = highlightText(
    company.name || "Name not listed",
    highlightQuery
  );

  const oldName = company.old_name
    ? `<p class="old-name">
         <strong>Previously:</strong>
         ${highlightText(company.old_name, highlightQuery)}
       </p>`
    : "";

  const companyNumber = highlightText(
    company.company_number || "Not listed",
    highlightQuery,
    true
  );

  return `
    <article class="company-card" style="animation-delay:${Math.min(index * 24, 240)}ms">

      <div class="card-topline">
        <h3 class="company-name">${companyName}</h3>

        <span class="status-badge ${statusClass(company.status)}">
          ${escapeHTML(company.status || "Status not listed")}
        </span>
      </div>

      ${oldName}

      <div class="company-number-row">
        <span class="company-number-label">COMPANY NO.</span>

        <span class="company-number">${companyNumber}</span>

        ${
          company.company_number
            ? `<button class="copy-button" type="button"
                data-copy="${escapeHTML(company.company_number)}"
                aria-label="Copy company number"
                title="Copy company number">

                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="8" y="8" width="12" height="12" rx="2"/>
                  <path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/>
                </svg>

              </button>`
            : ""
        }
      </div>

      <div class="card-details">
        <div class="detail-item">
          <span class="detail-label">Registered state</span>
          <span class="detail-value">${escapeHTML(company.state || "Not listed")}</span>
        </div>

        <div class="detail-item">
          <span class="detail-label">Incorporated</span>
          <span class="detail-value">${escapeHTML(formatDate(company.incorporated))}</span>
        </div>

        <div class="detail-item">
          <span class="detail-label">Paid-up capital</span>
          <span class="detail-value">${escapeHTML(formatCurrency(company.paid_up_capital_inr))}</span>
        </div>
      </div>

    </article>`;
}
```

Your other company card elements, including the status badge and copy button, remain unchanged.

## Step 4. Connect highlighting to the Search button

Find your existing search form submit listener\:

```javascript
elements.searchForm.addEventListener("submit", (event) => {
```

Inside this listener, find the valid search submission at the bottom\:

```javascript
submittedQuery = query;
hasSubmittedSearch = true;
isSearchDirty = false;
visibleLimit = PAGE_SIZE;
setSearchFeedback("");
render();
```

Replace only the last `render()` with\:

```javascript
startSearchHighlight();
```

The final part should look like\:

```javascript
submittedQuery = query;
hasSubmittedSearch = true;
isSearchDirty = false;
visibleLimit = PAGE_SIZE;

setSearchFeedback("");

// Render results and highlight matching words
startSearchHighlight();
```

Now highlighting will start whenever the user clicks Search or presses Enter.

### Also update the input event

Find\:

```javascript
elements.search.addEventListener("input", () => {
```

Immediately after the opening line, add\:

```javascript
stopSearchHighlight();
```

It should look like\:

```javascript
elements.search.addEventListener("input", () => {
  stopSearchHighlight();

  isSearchDirty = true;
  elements.clearSearch.hidden = !elements.search.value;

  // Keep the rest of your existing code unchanged
});
```

This ensures that when a user starts editing a new query, previous highlighting is removed.

### Update the clear search event

Find\:

```javascript
elements.clearSearch.addEventListener("click", () => {
```

Add this as its first statement\:

```javascript
stopSearchHighlight();
```

### Update `clearSearchAndFilters()`

Add this at the beginning of the function\:

```javascript
function clearSearchAndFilters() {
  stopSearchHighlight();

  // Keep the rest of your existing code unchanged
```

### Update `setCompanies()`

Similarly, add this at the beginning of `setCompanies()`\:

```javascript
function setCompanies(text, fileName) {
  stopSearchHighlight();

  // Keep the rest of your existing code unchanged
```

These changes ensure that highlights don't remain after clearing a search or loading a different CSV.

**Important\:** Don't add `stopSearchHighlight()` to `resetFilters()` or `handleFilterChange()`\. This allows the highlight to remain visible for its original three-second duration when the user changes a filter.

## Step 5. Add highlight styling in `style.css`

Go to the **very bottom of your existing `style.css`** and add\:

```css

/* =========================================
   COMPANY SEARCH HIGHLIGHT
========================================= */

.search-highlight {
  display: inline;
  padding: 1px 3px;
  border-radius: 4px;

  color: #624300;
  background: #ffe39a;

  font-weight: 800;

  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;

  animation: searchHighlightIn 0.2s ease-out;
}

@keyframes searchHighlightIn {
  from {
    background-color: transparent;
  }

  to {
    background-color: #ffe39a;
  }
}

/* Dark theme highlight */
html[data-theme="dark"] .search-highlight {
  color: #ffe8ac;
  background: rgba(245, 190, 70, 0.23);
  box-shadow: 0 0 0 1px rgba(245, 190, 70, 0.20);
}

html[data-theme="dark"] .search-highlight {
  animation: darkSearchHighlightIn 0.2s ease-out;
}

@keyframes darkSearchHighlightIn {
  from {
    background-color: transparent;
  }

  to {
    background-color: rgba(245, 190, 70, 0.23);
  }
}
```

This gives you a warm yellow highlight in light mode and a softer golden highlight in dark mode.

## Step 6. Test the functionality

Save both files and refresh your website using `Ctrl + Shift + R`\.

Try these examples\:

| Search input | Expected highlighting |  
|--------|--------|  
| `Reliance` | Reliance in current or previous name |  
| `Relianc` | Full matching word Reliance |  
| `Tata` | Tata in relevant company names |  
| `Pvt Ltd` | Private Limited or Pvt Ltd |  
| `312456` | Matching digits inside company number |  
| Previous company name | Matching words in the Previous name field |

**Expected timing\:**

**Highlight visibility** (3 seconds)

# s

Highlighted Automatically removed

### Final checklist

- [ ] Current company name highlighting works.  
- [ ] Previous company name highlighting works.  
- [ ] Company number partial highlighting works.  
- [ ] Spelling mistakes highlight the closest matching word.  
- [ ] Highlight automatically disappears after 3 seconds.  
- [ ] Clear search removes highlighting immediately.  
- [ ] Editing the search removes the old highlighting.  
- [ ] Filtering and Load More preserve the remaining highlight duration.  
- [ ] Light and dark themes both display highlighting correctly.  
- [ ] Copy company number functionality remains intact.

**Only two files need modifications: `script.js` and `style.css`\.** Your HTML, CSV, search ranking, responsive layout and existing theme functionality remain unchanged. No dependencies are required.

---

## Human

_Dec 23, 2026, 10:03 PM_

![image.webp](data:image/webp;base64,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)

i want to add a new filter whether you are searching for "name" or "old name" to the left side of state filter

---

## Assistant

_Dec 23, 2026, 10:03 PM_

We'll use your existing `.filter-row` and `.filter-group` styles, so the new dropdown will automatically match your current design, including dark mode and mobile responsiveness. (Pasted text (3)(2).txt, lines 670–740)

## Step 1. Update `index.html`

Find the existing filter section\:

```html
<div class="filter-row">
  <div class="filter-group">
    <label for="state-filter">State</label>
```

**Insert this new block immediately after `<div class="filter-row">`, before the State filter.**

```html

<!-- Search field filter -->
<div class="filter-group">
  <label for="search-field-filter">Search in</label>

  <div class="select-wrap">
    <select id="search-field-filter">
      <option value="all">All fields</option>
      <option value="name">Company name</option>
      <option value="old_name">Old name</option>
      <option value="company_number">Company number</option>
    </select>

    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m7 10 5 5 5-5" />
    </svg>
  </div>
</div>
```

Your complete filter row should now look like this\:

```html

<div class="filter-row">

  <!-- NEW: Search field -->
  <div class="filter-group">
    <label for="search-field-filter">Search in</label>
    <div class="select-wrap">
      <select id="search-field-filter">
        <option value="all">All fields</option>
        <option value="name">Company name</option>
        <option value="old_name">Old name</option>
        <option value="company_number">Company number</option>
      </select>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m7 10 5 5 5-5" />
      </svg>
    </div>
  </div>

  <!-- Existing State filter -->
  <div class="filter-group">
    <label for="state-filter">State</label>
    <div class="select-wrap">
      <select id="state-filter">
        <option value="">All states</option>
      </select>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m7 10 5 5 5-5" />
      </svg>
    </div>
  </div>

  <!-- Existing Status filter -->
  <div class="filter-group">
    <label for="status-filter">Company status</label>
    <div class="select-wrap">
      <select id="status-filter">
        <option value="">All statuses</option>
      </select>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m7 10 5 5 5-5" />
      </svg>
    </div>
  </div>

  <!-- Existing Reset button -->
  <button id="reset-filters" class="reset-button" type="button">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 11a8 8 0 1 1 2.2 5.5M4 5v6h6" />
    </svg>
    Reset filters
  </button>

</div>
```

## Step 2. Update `script.js`

### A. Add the new element

Find your existing `elements` object near the beginning of `script.js`\:

```javascript
const elements = {
  searchForm: document.getElementById("search-form"),
  searchFeedback: document.getElementById("search-feedback"),
  search: document.getElementById("search-input"),
  clearSearch: document.getElementById("clear-search"),
  state: document.getElementById("state-filter"),
```

Add this line immediately after `clearSearch`\:

```javascript
searchField: document.getElementById("search-field-filter"),
```

It should look like\:

```javascript
const elements = {
  searchForm: document.getElementById("search-form"),
  searchFeedback: document.getElementById("search-feedback"),
  search: document.getElementById("search-input"),
  clearSearch: document.getElementById("clear-search"),

  // New search field filter
  searchField: document.getElementById("search-field-filter"),

  state: document.getElementById("state-filter"),
  status: document.getElementById("status-filter"),

  // Keep all remaining existing properties unchanged
};
```

### B. Update `getMatchScore()`

Find your existing function\:

```javascript
function getMatchScore(company, query) {
  if (!query.trim()) return 1;

  return Math.max(
    scoreField(query, company.name, 1),
    scoreField(query, company.old_name, 0.97),
    scoreField(query, company.company_number, 1.04),
  );
}
```

Replace it with\:

```javascript

function getMatchScore(company, query, searchField = "all") {
  if (!query.trim()) return 1;

  // Search only within the selected field
  switch (searchField) {

    case "name":
      return scoreField(query, company.name, 1);

    case "old_name":
      return scoreField(query, company.old_name, 0.97);

    case "company_number":
      return scoreField(query, company.company_number, 1.04);

    // Default: search across all fields
    case "all":
    default:
      return Math.max(
        scoreField(query, company.name, 1),
        scoreField(query, company.old_name, 0.97),
        scoreField(query, company.company_number, 1.04),
      );
  }
}
```

This is the main change. Your existing fuzzy matching through `scoreField()` remains unchanged.

### C. Update `getFilteredCompanies()`

Find the beginning of your existing function\:

```javascript
function getFilteredCompanies() {
  const query = submittedQuery;
  const selectedState = elements.state.value;
  const selectedStatus = elements.status.value;
```

Replace the entire function with\:

```javascript

function getFilteredCompanies() {
  const query = submittedQuery;

  // New search field selection
  const selectedSearchField = elements.searchField.value || "all";

  const selectedState = elements.state.value;
  const selectedStatus = elements.status.value;

  return companies
    .map((company) => ({
      company,
      score: getMatchScore(
        company,
        query,
        selectedSearchField
      )
    }))
    .filter((item) => item.score > 0)
    .filter(
      (item) =>
        !selectedState ||
        item.company.state === selectedState
    )
    .filter(
      (item) =>
        !selectedStatus ||
        item.company.status === selectedStatus
    )
    .sort((a, b) => {
      if (query && b.score !== a.score) {
        return b.score - a.score;
      }

      return a.company.name.localeCompare(b.company.name);
    })
    .map((item) => item.company);
}
```

Now the results will depend on the selected search field, state and company status.

### D. Update the `hasFilters` variable in `render()`

Inside your existing `render()` function, find\:

```javascript
const hasFilters = Boolean(elements.state.value || elements.status.value);
```

Replace with\:

```javascript
const hasFilters = Boolean(
  elements.searchField.value !== "all" ||
  elements.state.value ||
  elements.status.value
);
```

This ensures the results summary correctly accounts for the new filter.

### E. Update filter reset functionality

Find\:

```javascript
function resetFilters() {
  elements.state.value = "";
  elements.status.value = "";
  visibleLimit = PAGE_SIZE;
  render();
}
```

Replace with\:

```javascript
function resetFilters() {
  elements.searchField.value = "all";
  elements.state.value = "";
  elements.status.value = "";

  visibleLimit = PAGE_SIZE;

  render();
}
```

Also, in `clearSearchAndFilters()`, find\:

```javascript
elements.search.value = "";
elements.state.value = "";
elements.status.value = "";
```

Change it to\:

```javascript
elements.search.value = "";
elements.searchField.value = "all";
elements.state.value = "";
elements.status.value = "";
```

Finally, in `setCompanies()`, add\:

```javascript
elements.searchField.value = "all";
```

alongside the existing code that resets the State and Status filters. This ensures that uploading a new CSV resets all filters.

### F. Add the filter event listener

Find this existing section near the bottom of your `script.js`\:

```javascript
elements.state.addEventListener("change", handleFilterChange);
elements.status.addEventListener("change", handleFilterChange);
elements.reset.addEventListener("click", resetFilters);
```

Add the new listener\:

```javascript
elements.searchField.addEventListener(
  "change",
  handleFilterChange
);
```

Your final event listener section should look like\:

```javascript
function handleFilterChange() {
  visibleLimit = PAGE_SIZE;
  render();
}

// Search field filter
elements.searchField.addEventListener(
  "change",
  handleFilterChange
);

// Existing filters
elements.state.addEventListener("change", handleFilterChange);
elements.status.addEventListener("change", handleFilterChange);

elements.reset.addEventListener("click", resetFilters);
elements.emptyReset.addEventListener("click", clearSearchAndFilters);
```

**No changes are needed to your search submission event listener.** Changing the dropdown after submitting a query will automatically refine the existing results.

---

## Step 3. CSS and responsive layout

You do not need to add new CSS.

Your current stylesheet already contains\:

```css
.filter-row {
  display: flex;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 14px;
}

.filter-group {
  flex: 1 1 200px;
  max-width: 255px;
}
```

It also has a two-column mobile grid\:

```css
@media (max-width: 760px) {
  .filter-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }

  .filter-group {
    max-width: none;
  }
}
```

So the additional dropdown will automatically use the existing styling on desktop and mobile. (Pasted text (3)(2).txt, lines 670–740) (lines 1550–1605)

## Step 4. Expected appearance

**Desktop layout**

**SEARCH IN**

All fields

**STATE**

All states

**COMPANY STATUS**

All statuses

Reset filters appears after the three dropdowns.

**Available search options**

All fields

Company name

Old name

Company number

Selected:

## Step 5. Test the functionality

After saving your files, refresh the website using `Ctrl + Shift + R`\.

Try these searches\:

| Search query | Search in | Expected result |  
|--------|--------|--------|  
| Tata | Company name | Companies with Tata in current name |  
| Tata | Old name | Companies with Tata in previous name |  
| Reliance | All fields | Matches across all three fields |  
| 312456 | Company number | Matches within company numbers |  
| Reliance | Company name | No match if Reliance only appears in old name |

Also verify that State and Company Status filters work together with the new dropdown.

**Final behavior\:** The new Search in filter will appear to the left of State. Its default is All fields, so your original search behavior remains unchanged until someone selects a narrower search field. Both desktop and mobile layouts, and light and dark themes, will continue using your existing design.

---

## Human

_Dec 23, 2026, 10:45 PM_

i want to add a professional and visually appealing FAQ section just above the footer of the website, a layout where users can click on a question to expand or collapse answer, include relevant questions about company searching, how it works, etc,  ensure the section matches the existing website theme, supports dark mode, and is fully responsive across desktop and mobile devices,

---

## Assistant

_Dec 23, 2026, 10:45 PM_

Let's add a polished **Frequently Asked Questions (FAQ)** section directly above your existing footer. We'll use an accordion design with expandable questions, subtle animations, and styling that automatically adapts to your light and dark themes.

We'll modify only **`index.html` and `style.css`**\. No JavaScript or additional dependencies are required.

## 1\. Add the FAQ section in `index.html`

Find the following part near the bottom of your HTML\:

```html
</main>

<footer class="site-footer" id="site-footer">
```

Insert this entire FAQ section **between `</main>` and `<footer>`**\.

```html

<!-- =========================================
     FREQUENTLY ASKED QUESTIONS
========================================= -->

<section class="faq-section" id="faq" aria-labelledby="faq-title">
  <div class="faq-inner">

    <!-- FAQ Heading -->
    <div class="faq-heading">

      <div class="faq-heading-copy">
        <span class="faq-eyebrow">
          <span class="faq-eyebrow-dot"></span>
          HELP CENTER
        </span>

        <h2 id="faq-title">Frequently Asked Questions</h2>

        <p>
          Everything you need to know about searching,
          filtering, and exploring company records.
        </p>
      </div>

      <a
        href="mailto:prateekjangir4576@gmail.com"
        class="faq-contact-link"
      >
        <span class="faq-contact-icon" aria-hidden="true">
          ?
        </span>

        <span>
          <strong>Still have questions?</strong>
          <small>Get in touch with us</small>
        </span>

        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7 17 17 7M7 7h10v10"/>
        </svg>
      </a>

    </div>

    <!-- FAQ Accordion -->
    <div class="faq-grid">

      <!-- Question 1 -->
      <details class="faq-item" open>
        <summary>
          <span class="faq-question">
            What can I search for using Company Finder?
          </span>
          <span class="faq-toggle" aria-hidden="true"></span>
        </summary>

        <div class="faq-answer">
          <p>
            You can search for companies using their current
            company name, previous company name, or company
            identification number (CIN). You can also use
            the Search In filter to specify which field
            you want to search.
          </p>
        </div>
      </details>

      <!-- Question 2 -->
      <details class="faq-item">
        <summary>
          <span class="faq-question">
            Can I find a company if I make a spelling mistake?
          </span>
          <span class="faq-toggle" aria-hidden="true"></span>
        </summary>

        <div class="faq-answer">
          <p>
            Yes! Company Finder uses fuzzy matching to identify
            similar company names. Even if your spelling is not
            exact, it can find companies with closely matching
            words and display relevant results.
          </p>
        </div>
      </details>

      <!-- Question 3 -->
      <details class="faq-item">
        <summary>
          <span class="faq-question">
            What is the purpose of the "Search In" filter?
          </span>
          <span class="faq-toggle" aria-hidden="true"></span>
        </summary>

        <div class="faq-answer">
          <p>
            The Search In filter lets you choose where to look
            for a company. You can search across All Fields,
            only the current Company Name, only the Old Name,
            or only the Company Number.
          </p>
        </div>
      </details>

      <!-- Question 4 -->
      <details class="faq-item">
        <summary>
          <span class="faq-question">
            Can I combine multiple filters?
          </span>
          <span class="faq-toggle" aria-hidden="true"></span>
        </summary>

        <div class="faq-answer">
          <p>
            Absolutely! You can combine the Search In filter
            with State and Company Status filters to narrow
            down your results. For example, you can search
            company names within a particular state and
            status at the same time.
          </p>
        </div>
      </details>

      <!-- Question 5 -->
      <details class="faq-item">
        <summary>
          <span class="faq-question">
            Why am I not getting any matching results?
          </span>
          <span class="faq-toggle" aria-hidden="true"></span>
        </summary>

        <div class="faq-answer">
          <p>
            Check your spelling, try a shorter search term,
            or select All Fields in the Search In filter.
            Also check whether your State and Company Status
            filters are restricting the results. You can
            use Reset Filters to clear the filters.
          </p>
        </div>
      </details>

      <!-- Question 6 -->
      <details class="faq-item">
        <summary>
          <span class="faq-question">
            Where does the company information come from?
          </span>
          <span class="faq-toggle" aria-hidden="true"></span>
        </summary>

        <div class="faq-answer">
          <p>
            Company information is loaded from the CSV dataset
            provided with the website or from a CSV file
            selected using Replace CSV. The displayed records
            reflect the contents of that dataset.
          </p>
        </div>
      </details>

      <!-- Question 7 -->
      <details class="faq-item">
        <summary>
          <span class="faq-question">
            Is the company information updated automatically?
          </span>
          <span class="faq-toggle" aria-hidden="true"></span>
        </summary>

        <div class="faq-answer">
          <p>
            No. Company Finder currently works with the CSV
            dataset you provide. It does not automatically
            retrieve or verify the latest company information
            from the Ministry of Corporate Affairs (MCA).
            Use an updated CSV to refresh the records.
          </p>
        </div>
      </details>

      <!-- Question 8 -->
      <details class="faq-item">
        <summary>
          <span class="faq-question">
            How can I upload a different company dataset?
          </span>
          <span class="faq-toggle" aria-hidden="true"></span>
        </summary>

        <div class="faq-answer">
          <p>
            Click Replace CSV in the navigation bar and select
            your new CSV file. The website will read the
            selected file and update the company records
            and available filters.
          </p>
        </div>
      </details>

    </div>

    <!-- FAQ Bottom Note -->
    <div class="faq-bottom-note">
      <span class="faq-note-icon" aria-hidden="true">i</span>

      <p>
        Company Finder displays information from your selected
        CSV dataset. Always refer to official sources when
        independent verification is required.
      </p>
    </div>

  </div>
</section>
```

This gives you eight relevant questions covering searching, fuzzy matching, filters, CSV uploads, and data accuracy.

## 2\. Add FAQ styling in `style.css`

Go to the **very bottom of your existing `style.css`** and paste this complete CSS block.

```css

/* =========================================
   FREQUENTLY ASKED QUESTIONS
========================================= */

.faq-section {
  width: 100%;
  margin-top: 55px;
  padding: 64px 0 58px;

  border-top: 1px solid var(--line);
  background: var(--surface-soft);
}

.faq-inner {
  width: min(1180px, calc(100% - 56px));
  margin: 0 auto;
}

/* FAQ heading */

.faq-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 30px;
  margin-bottom: 30px;
}

.faq-heading-copy {
  max-width: 650px;
}

.faq-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;

  color: var(--accent);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.5px;
}

.faq-eyebrow-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 0 4px var(--accent-soft);
}

.faq-heading h2 {
  margin: 0 0 10px;

  color: var(--ink);
  font-family: "Manrope", sans-serif;
  font-size: clamp(25px, 3vw, 32px);
  font-weight: 800;
  letter-spacing: -1px;
}

.faq-heading-copy > p {
  max-width: 570px;
  margin: 0;

  color: var(--muted);
  font-size: 14px;
  line-height: 1.7;
}

/* Contact help link */

.faq-contact-link {
  display: inline-flex;
  align-items: center;
  gap: 11px;
  flex: 0 0 auto;

  padding: 12px 15px;
  border: 1px solid var(--line);
  border-radius: 12px;

  background: var(--surface);
  color: var(--ink);
  text-decoration: none;

  box-shadow: var(--shadow-sm);
  transition: all 0.2s ease;
}

.faq-contact-link:hover {
  border-color: var(--accent);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.faq-contact-icon {
  width: 32px;
  height: 32px;
  display: grid;
  place-items: center;

  border-radius: 9px;
  background: var(--accent-soft);
  color: var(--accent);

  font-family: "Manrope", sans-serif;
  font-size: 17px;
  font-weight: 800;
}

.faq-contact-link > span:nth-child(2) {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.faq-contact-link strong {
  font-size: 11.5px;
  font-weight: 800;
}

.faq-contact-link small {
  color: var(--muted);
  font-size: 10.5px;
}

.faq-contact-link > svg {
  width: 16px;
  height: 16px;
  margin-left: 5px;

  fill: none;
  stroke: var(--accent);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* FAQ grid */

.faq-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  align-items: start;
}

/* Individual accordion item */

.faq-item {
  min-width: 0;
  overflow: hidden;

  border: 1px solid var(--line);
  border-radius: 13px;

  background: var(--surface);
  box-shadow: var(--shadow-sm);

  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    background-color 0.2s ease;
}

.faq-item:hover {
  border-color: var(--line-strong);
}

.faq-item[open] {
  border-color: var(--line-strong);
  box-shadow: var(--shadow-md);
}

/* Clickable question */

.faq-item summary {
  min-height: 65px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  padding: 16px 19px;

  color: var(--ink);
  font-size: 13px;
  font-weight: 700;
  line-height: 1.55;

  cursor: pointer;
  list-style: none;

  transition:
    color 0.18s ease,
    background-color 0.18s ease;
}

.faq-item summary::-webkit-details-marker {
  display: none;
}

.faq-item summary:hover {
  color: var(--accent);
}

.faq-item summary:focus-visible {
  outline: 3px solid var(--accent-glow);
  outline-offset: -3px;
  border-radius: 12px;
}

/* Plus / minus icon */

.faq-toggle {
  position: relative;
  width: 27px;
  height: 27px;
  flex: 0 0 27px;

  display: grid;
  place-items: center;

  border: 1px solid var(--line);
  border-radius: 8px;

  background: var(--surface-soft);
  transition: all 0.2s ease;
}

.faq-toggle::before,
.faq-toggle::after {
  content: "";

  position: absolute;
  width: 11px;
  height: 1.8px;

  border-radius: 2px;
  background: var(--accent);

  transition:
    transform 0.2s ease,
    opacity 0.2s ease;
}

.faq-toggle::after {
  transform: rotate(90deg);
}

/* Rotate plus into minus when expanded */

.faq-item[open] .faq-toggle {
  border-color: var(--accent);
  background: var(--accent-soft);
}

.faq-item[open] .faq-toggle::after {
  opacity: 0;
  transform: rotate(0);
}

/* Answer */

.faq-answer {
  padding: 0 19px 19px;
  animation: faqAnswerIn 0.22s ease;
}

.faq-answer p {
  margin: 0;
  padding-top: 13px;

  border-top: 1px solid var(--line);

  color: var(--muted);
  font-size: 12.5px;
  line-height: 1.85;
}

@keyframes faqAnswerIn {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Bottom information */

.faq-bottom-note {
  display: flex;
  align-items: flex-start;
  gap: 11px;

  max-width: 900px;
  margin: 26px auto 0;
  padding: 14px 17px;

  border: 1px solid var(--line);
  border-radius: 11px;

  background: var(--surface);
}

.faq-note-icon {
  width: 20px;
  height: 20px;
  flex: 0 0 20px;

  display: grid;
  place-items: center;

  border-radius: 50%;
  background: var(--accent-soft);
  color: var(--accent);

  font-family: "Manrope", sans-serif;
  font-size: 12px;
  font-weight: 800;
}

.faq-bottom-note p {
  margin: 0;
  color: var(--muted);
  font-size: 11.5px;
  line-height: 1.7;
}

/* =========================================
   FAQ RESPONSIVE DESIGN
========================================= */

@media (max-width: 960px) {
  .faq-heading {
    align-items: flex-start;
  }

  .faq-grid {
    gap: 12px;
  }
}

/* Mobile */

@media (max-width: 760px) {
  .faq-section {
    margin-top: 38px;
    padding: 44px 0 40px;
  }

  .faq-inner {
    width: min(100% - 36px, 640px);
  }

  .faq-heading {
    flex-direction: column;
    align-items: flex-start;
    gap: 19px;
    margin-bottom: 24px;
  }

  .faq-heading h2 {
    font-size: 25px;
  }

  .faq-heading-copy > p {
    font-size: 13px;
  }

  .faq-contact-link {
    width: 100%;
    max-width: 340px;
  }

  .faq-grid {
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .faq-item summary {
    min-height: 59px;
    padding: 14px 15px;
    font-size: 12.5px;
  }

  .faq-answer {
    padding: 0 15px 16px;
  }

  .faq-answer p {
    font-size: 12px;
    line-height: 1.8;
  }

  .faq-bottom-note {
    margin-top: 20px;
    padding: 12px 13px;
  }
}

/* Small phones */

@media (max-width: 390px) {
  .faq-inner {
    width: calc(100% - 28px);
  }

  .faq-heading h2 {
    font-size: 23px;
  }

  .faq-item summary {
    gap: 10px;
    font-size: 12px;
  }

  .faq-contact-link {
    max-width: 100%;
  }
}

/* Keep FAQ directly above the footer */

.site-footer {
  margin-top: 0;
}
```

## 3\. Dark mode support

Your existing stylesheet already defines theme variables such as\:

```css
--surface
--surface-soft
--ink
--muted
--line
--accent
--shadow-sm
--shadow-md
```

The FAQ styling uses these variables instead of hardcoded light-theme colors. Your existing `data-theme="dark"` switch will therefore automatically update the entire FAQ section.

No additional dark-mode JavaScript or CSS overrides are necessary.

## 4\. Add FAQ to your footer navigation

It would also be useful to let visitors navigate directly to the FAQ section.

In your existing footer's **Quick Links** column, add\:

```html
<a href="#faq">Frequently Asked Questions</a>
```

For example\:

```html
<div class="footer-column">
  <h3>Quick Links</h3>

  <a href="#top">Home</a>
  <a href="#search-section">Search Companies</a>
  <a href="#results-grid">Company Results</a>
  <a href="#faq">Frequently Asked Questions</a>
  <a href="#site-footer">About</a>
</div>
```

## 5\. Expected appearance

(HELP CENTER)

# Frequently Asked Questions

Everything you need to know about searching, filtering, and exploring company records.

Interactive preview of the FAQ accordion. Your actual website will contain all eight questions.

**Responsive behavior\:**

| Device | Layout |  
|--------|--------|  
| Desktop | Two-column FAQ accordion |  
| Tablet | Two-column layout with adjusted spacing |  
| Mobile | Single-column expandable questions |  
| Small phones | Compact questions and answer spacing |

## 6\. Final testing checklist

After saving `index.html` and `style.css`, refresh using `Ctrl + Shift + R`\.

- [ ] FAQ appears immediately above the footer.  
- [ ] Clicking a question expands its answer.  
- [ ] Clicking it again collapses the answer.  
- [ ] Multiple questions can be expanded independently.  
- [ ] Plus icon changes to a minus icon.  
- [ ] Light mode and dark mode both look correct.  
- [ ] Contact link opens your email application.  
- [ ] FAQ footer link scrolls to the FAQ section.  
- [ ] Mobile layout displays one column without horizontal scrolling.

**No JavaScript modifications or dependencies are required.** The accordion uses native HTML `<details>` and `<summary>` elements, which also provide keyboard accessibility and work without JavaScript.

---

## Human

_Dec 23, 2026, 10:56 PM_

i want the faq questions in only one column instead of two, tell me how to change it

---

## Assistant

_Dec 23, 2026, 10:56 PM_

You only need to change **one CSS property** in `style.css`.

Find this existing rule:

```css
.faq-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  align-items: start;
}
```

Replace it with:

```css
.faq-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
  align-items: start;
}
```

Also, in your responsive CSS, find:

```css
@media (max-width: 960px) {
  .faq-grid {
    gap: 12px;
  }
}
```

You can keep this unchanged.

**Result:**  
- All FAQ questions will appear in a single vertical column.  
- Each question will occupy the available width.  
- Desktop, tablet and mobile layouts will be consistent.  
- Dark mode and accordion functionality will remain unchanged.

Save `style.css` and refresh with `Ctrl + Shift + R`.

---

## Human

_Dec 24, 2026, 7:03 PM_

i want to make every search result card clickable, when a user clicks on any result card, open a large, professionally designed modal displaying the complete details of that company, include all available company information in a organized layout with clearly separated sections   
add a close button and allow users to close the modal by clicking outside it or pressing the esc key.   
ensure the modal matches the existing website theme, supports dark mode, and is fully responsive on desktop and mobile devices. preserve the existing search functionality and result card design  
 tell me step by step where to update the code

---

## Assistant

_Dec 24, 2026, 7:04 PM_

We'll implement this using a **company details modal** that opens whenever someone clicks a company result card.

The modal will have a large, organized layout, a close button, smooth opening animation, and support for closing by clicking outside or pressing `Esc`\.

We'll preserve your existing search, fuzzy matching, filters, highlighting, copy button, dark mode, and responsive card design.

Your current JavaScript already generates company cards using `renderCard()` and handles copy-button clicks through event delegation. We'll extend that structure instead of rebuilding the cards. (Pasted text (2)(3).txt, lines 388–429) (Pasted text (2)(3).txt, lines 725–759)

## 1\. What the modal will display

Your current CSV parser maps these seven company fields: (Pasted text (2)(3).txt, lines 164–191)

| Section | Company information |  
|--------|--------|  
| Company identity | Current company name |  
| Company identity | Previous company name |  
| Registration details | Company number / CIN |  
| Registration details | Company status |  
| Registration details | Registered state |  
| Registration details | Date of incorporation |  
| Financial information | Paid-up capital |  
| Record information | Source CSV filename |

Missing values will display as "Not listed" rather than leaving blank spaces.

## 2\. Add modal HTML in `index.html`

Find this section near the bottom of your HTML\:

```html
</footer>

<div
  id="toast-region"
  class="toast-region"
  aria-live="polite"
  aria-atomic="true"
></div>
```

Insert the following modal **between `</footer>` and `<div id="toast-region">`**\.

```html

<!-- =========================================
     COMPANY DETAILS MODAL
========================================= -->

<dialog
  id="company-modal"
  class="company-modal"
  aria-labelledby="company-modal-title"
  aria-describedby="company-modal-subtitle"
>
  <div class="company-modal-shell">

    <!-- Modal Header -->
    <header class="company-modal-header">

      <div class="company-modal-heading">
        <span class="modal-eyebrow">
          <span class="modal-eyebrow-dot"></span>
          COMPANY PROFILE
        </span>

        <h2 id="company-modal-title">Company Details</h2>

        <p id="company-modal-subtitle">
          Complete company information
        </p>
      </div>

      <button
        id="company-modal-close"
        class="modal-close"
        type="button"
        aria-label="Close company details"
        title="Close"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m18 6-12 12M6 6l12 12"/>
        </svg>
      </button>

    </header>

    <!-- Dynamic Company Information -->
    <div
      id="company-modal-content"
      class="company-modal-content"
    ></div>

    <!-- Modal Footer -->
    <footer class="company-modal-footer">

      <div class="modal-source-info">
        <span class="modal-source-dot"></span>
        <span>
          Source:
          <strong id="company-modal-source">companies.csv</strong>
        </span>
      </div>

      <button
        id="company-modal-done"
        class="modal-done-button"
        type="button"
      >
        Close details
      </button>

    </footer>

  </div>
</dialog>
```

This dialog is outside your main page and footer, so it will appear above the entire website.

## 3\. Update `script.js`

### Step A. Add modal elements

Find your existing `elements` object near the beginning of `script.js`\.

Add these properties after your existing `grid` property\:

```javascript
// Company details modal
companyModal: document.getElementById("company-modal"),
companyModalTitle: document.getElementById("company-modal-title"),
companyModalSubtitle: document.getElementById("company-modal-subtitle"),
companyModalContent: document.getElementById("company-modal-content"),
companyModalSource: document.getElementById("company-modal-source"),
companyModalClose: document.getElementById("company-modal-close"),
companyModalDone: document.getElementById("company-modal-done"),
```

For example\:

```javascript
const elements = {
  // Your existing properties...

  grid: document.getElementById("results-grid"),

  // New modal elements
  companyModal: document.getElementById("company-modal"),
  companyModalTitle: document.getElementById("company-modal-title"),
  companyModalSubtitle: document.getElementById("company-modal-subtitle"),
  companyModalContent: document.getElementById("company-modal-content"),
  companyModalSource: document.getElementById("company-modal-source"),
  companyModalClose: document.getElementById("company-modal-close"),
  companyModalDone: document.getElementById("company-modal-done"),

  empty: document.getElementById("empty-state"),

  // Keep remaining properties unchanged...
};
```

### Step B. Add a variable for the previously focused card

Find your existing variables\:

```javascript
let companies = [];
let visibleLimit = PAGE_SIZE;
let sourceName = "companies.csv";
let submittedQuery = "";
let hasSubmittedSearch = false;
let isSearchDirty = true;
```

Add\:

```javascript
// Store the card that opened the modal
let lastFocusedCard = null;
```

This helps return keyboard focus to the same card after closing the modal.

### Step C. Make result cards identifiable

Find your existing `renderCard(company, index)` function.

Inside its returned HTML, find the opening article tag\:

```javascript
<article class="company-card" style="animation-delay:${Math.min(index * 24, 240)}ms">
```

Replace only that line with\:

```javascript
<article
  class="company-card"
  data-company-index="${companies.indexOf(company)}"
  tabindex="0"
  aria-haspopup="dialog"
  aria-label="Open full details for ${escapeHTML(company.name || "company")}"
  style="animation-delay:${Math.min(index * 24, 240)}ms"
>
```

**Important\:** Do not replace the rest of `renderCard()`\.

This preserves your existing company card design, including the previous-name display, company number, copy button, and any search highlighting you've added.

### Step D. Add the modal rendering function

Find this function in `script.js`\:

```javascript
function getFilteredCompanies() {
```

Immediately **above it**, add the following code.

```javascript

// =========================================
// COMPANY DETAILS MODAL
// =========================================

// Generate an individual detail field
function renderModalDetail(label, value, fullWidth = false) {
  return `
    <div class="modal-detail ${fullWidth ? "modal-detail-wide" : ""}">

      <span class="modal-detail-label">
        ${escapeHTML(label)}
      </span>

      <strong class="modal-detail-value">
        ${escapeHTML(value || "Not listed")}
      </strong>

    </div>
  `;
}

// Generate complete company information
function renderCompanyModal(company) {

  const companyName = company.name || "Name not listed";

  const status = company.status || "Status not listed";

  return `

    <!-- Company status -->
    <div class="modal-status-row">

      <span class="status-badge ${statusClass(company.status)}">
        ${escapeHTML(status)}
      </span>

      <span class="modal-record-type">
        Company record
      </span>

    </div>

    <!-- Section 1: Company Identity -->
    <section class="modal-detail-section">

      <div class="modal-section-heading">

        <span class="modal-section-number">01</span>

        <div>
          <h3>Company Identity</h3>
          <p>Basic information about the company</p>
        </div>

      </div>

      <div class="modal-detail-grid">

        ${renderModalDetail(
          "Current Company Name",
          company.name
        )}

        ${renderModalDetail(
          "Previous Company Name",
          company.old_name || "No previous name listed"
        )}

      </div>

    </section>

    <!-- Section 2: Registration Information -->
    <section class="modal-detail-section">

      <div class="modal-section-heading">

        <span class="modal-section-number">02</span>

        <div>
          <h3>Registration Details</h3>
          <p>Official company registration information</p>
        </div>

      </div>

      <div class="modal-detail-grid">

        ${renderModalDetail(
          "Company Number (CIN)",
          company.company_number
        )}

        ${renderModalDetail(
          "Registered State",
          company.state
        )}

        ${renderModalDetail(
          "Date of Incorporation",
          formatDate(company.incorporated)
        )}

        ${renderModalDetail(
          "Company Status",
          company.status
        )}

      </div>

    </section>

    <!-- Section 3: Financial Information -->
    <section class="modal-detail-section">

      <div class="modal-section-heading">

        <span class="modal-section-number">03</span>

        <div>
          <h3>Financial Information</h3>
          <p>Available financial details from the dataset</p>
        </div>

      </div>

      <div class="modal-detail-grid">

        ${renderModalDetail(
          "Paid-up Capital",
          formatCurrency(company.paid_up_capital_inr),
          true
        )}

      </div>

    </section>

  `;
}

// Open the company details modal
function openCompanyModal(company, triggerCard) {

  if (!company || !elements.companyModal) return;

  // Remember the selected card
  lastFocusedCard = triggerCard || null;

  // Update modal heading
  elements.companyModalTitle.textContent =
    company.name || "Company Details";

  // Show company number in subtitle
  elements.companyModalSubtitle.textContent =
    company.company_number
      ? `Company Number: ${company.company_number}`
      : "Complete company information";

  // Populate company information
  elements.companyModalContent.innerHTML =
    renderCompanyModal(company);

  // Show source CSV filename
  elements.companyModalSource.textContent = sourceName;

  // Open modal using native dialog API
  if (!elements.companyModal.open) {
    elements.companyModal.showModal();
  }

}

// Close company details modal
function closeCompanyModal() {

  if (elements.companyModal.open) {
    elements.companyModal.close();
  }

}
```

This function uses your existing `escapeHTML()`, `formatDate()`, `formatCurrency()` and `statusClass()` functions. Your original search logic remains untouched.

### Step E. Update the existing card click event

This is a particularly important step because your existing grid click listener is responsible for copying company numbers.

Find your existing event listener\:

```javascript
elements.grid.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-copy]");
  if (!button) return;
```

Replace the **entire existing `elements.grid.addEventListener("click", ...)` block** with this updated version\:

```javascript

elements.grid.addEventListener("click", async (event) => {

  // ---------------------------------------
  // 1. Handle copy company number
  // ---------------------------------------

  const copyButton = event.target.closest("[data-copy]");

  if (copyButton) {

    const value = copyButton.dataset.copy;

    const originalIcon =
      copyButton.dataset.originalIcon || copyButton.innerHTML;

    copyButton.dataset.originalIcon = originalIcon;

    try {
      await navigator.clipboard.writeText(value);

      copyButton.innerHTML =
        '<span aria-hidden="true">✓</span>';

      copyButton.classList.add("copied");

      copyButton.setAttribute(
        "aria-label",
        "Company number copied"
      );

      copyButton.title = "Copied";

      showToast(
        "Company number copied to clipboard.",
        "success"
      );

      window.clearTimeout(copyButton.copyResetTimer);

      copyButton.copyResetTimer = window.setTimeout(() => {

        copyButton.innerHTML = originalIcon;
        copyButton.classList.remove("copied");

        copyButton.setAttribute(
          "aria-label",
          "Copy company number"
        );

        copyButton.title = "Copy company number";

        delete copyButton.dataset.originalIcon;
        delete copyButton.copyResetTimer;

      }, 1300);

    } catch (error) {

      showToast(
        "Copy is not available in this browser.",
        "error"
      );

    }

    // Important: Do not open the modal after copying
    return;
  }

  // ---------------------------------------
  // 2. Handle company card click
  // ---------------------------------------

  const card = event.target.closest(
    ".company-card[data-company-index]"
  );

  if (!card) return;

  const companyIndex = Number(card.dataset.companyIndex);

  const company = companies[companyIndex];

  if (!company) return;

  openCompanyModal(company, card);

});
```

Notice the `return` after the copy functionality.

This ensures\:

- Clicking a card opens the modal.  
- Clicking the copy icon only copies the company number.  
- Clicking the company name, status, or other card information opens the modal.

### Step F. Add keyboard support

Immediately after the click event listener above, add\:

```javascript
// Open company details using keyboard
elements.grid.addEventListener("keydown", (event) => {

  const card = event.target.closest(
    ".company-card[data-company-index]"
  );

  // Only handle keyboard activation when the card itself is focused
  if (!card || event.target !== card) return;

  if (event.key === "Enter" || event.key === " ") {

    event.preventDefault();

    const companyIndex = Number(card.dataset.companyIndex);

    const company = companies[companyIndex];

    if (company) {
      openCompanyModal(company, card);
    }

  }

});
```

Now users can also open company details using `Enter` or `Space` when the card is focused.

### Step G. Add modal close events

Add the following JavaScript immediately after the keyboard event listener.

```javascript
// =========================================
// MODAL CLOSE EVENTS
// =========================================

// Close using header close button
elements.companyModalClose.addEventListener("click", () => {
  closeCompanyModal();
});

// Close using footer close button
elements.companyModalDone.addEventListener("click", () => {
  closeCompanyModal();
});

// Close by clicking outside the modal
elements.companyModal.addEventListener("click", (event) => {

  if (event.target !== elements.companyModal) return;

  const rect = elements.companyModal.getBoundingClientRect();

  const clickedOutside =
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom;

  if (clickedOutside) {
    closeCompanyModal();
  }

});

// Restore keyboard focus after closing
elements.companyModal.addEventListener("close", () => {

  if (lastFocusedCard && lastFocusedCard.isConnected) {
    lastFocusedCard.focus();
  }

  lastFocusedCard = null;

});
```

**What about the Esc key?**

Because we're using the native HTML `<dialog>` element with `showModal()`, browsers automatically close the modal when the user presses `Esc`\. No separate keyboard listener is required.

---

## 4\. Add modal styling in `style.css`

Go to the very bottom of your existing stylesheet and paste this CSS.

It uses your existing CSS variables, including `--surface-elevated`, `--ink`, `--muted`, `--line`, and `--accent`\. This means the modal will automatically adapt when your theme changes.

```css

/* =========================================
   COMPANY DETAILS MODAL
========================================= */

.company-card {
  cursor: pointer;
}

.company-card:focus-visible {
  outline: 3px solid var(--accent-glow);
  outline-offset: 3px;
}

.company-card .copy-button {
  cursor: pointer;
}

/* Main dialog */

.company-modal {
  width: min(780px, calc(100% - 32px));
  max-width: 780px;

  max-height: min(88vh, 900px);
  max-height: min(88dvh, 900px);

  margin: auto;
  padding: 0;
  overflow: hidden;

  border: 1px solid var(--line);
  border-radius: 20px;

  background: var(--surface-elevated);
  color: var(--ink);

  box-shadow: var(--shadow-lg);
}

.company-modal::backdrop {
  background: rgba(4, 8, 18, 0.68);
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
}

/* Modal entrance animation */

.company-modal[open] {
  animation: companyModalIn 0.22s ease-out;
}

@keyframes companyModalIn {
  from {
    opacity: 0;
    transform: translateY(12px) scale(0.985);
  }

  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* Modal structure */

.company-modal-shell {
  display: flex;
  flex-direction: column;

  max-height: min(88vh, 900px);
  max-height: min(88dvh, 900px);
}

/* Header */

.company-modal-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;

  padding: 25px 28px 22px;

  border-bottom: 1px solid var(--line);
  background: var(--surface);
}

.company-modal-heading {
  min-width: 0;
}

.modal-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;

  margin-bottom: 9px;

  color: var(--accent);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.4px;
}

.modal-eyebrow-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent);
}

.company-modal-header h2 {
  margin: 0;

  color: var(--ink);
  font-family: "Manrope", sans-serif;
  font-size: clamp(20px, 3vw, 25px);
  font-weight: 800;
  letter-spacing: -0.7px;
  overflow-wrap: anywhere;
}

.company-modal-header p {
  margin: 7px 0 0;

  color: var(--muted);
  font-size: 12px;
  line-height: 1.6;
}

/* Close button */

.modal-close {
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  flex: 0 0 auto;

  border: 1px solid var(--line);
  border-radius: 10px;

  color: var(--muted);
  background: var(--surface-soft);

  cursor: pointer;
  transition: all 0.18s ease;
}

.modal-close:hover {
  border-color: var(--red-border);
  color: var(--red);
  background: var(--red-soft);
}

.modal-close svg {
  width: 18px;
  height: 18px;

  fill: none;
  stroke: currentColor;
  stroke-width: 1.9;
  stroke-linecap: round;
}

/* Scrollable modal content */

.company-modal-content {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;

  padding: 23px 28px 28px;
}

/* Status information */

.modal-status-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;

  margin-bottom: 25px;
}

.modal-record-type {
  color: var(--muted);
  font-size: 11px;
  font-weight: 600;
}

/* Details sections */

.modal-detail-section + .modal-detail-section {
  margin-top: 25px;
  padding-top: 23px;

  border-top: 1px solid var(--line);
}

.modal-section-heading {
  display: flex;
  align-items: center;
  gap: 12px;

  margin-bottom: 16px;
}

.modal-section-number {
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  flex: 0 0 auto;

  border-radius: 10px;

  background: var(--accent-soft);
  color: var(--accent);

  font-family: "Manrope", sans-serif;
  font-size: 12px;
  font-weight: 800;
}

.modal-section-heading h3 {
  margin: 0;

  color: var(--ink);
  font-family: "Manrope", sans-serif;
  font-size: 14px;
  font-weight: 800;
}

.modal-section-heading p {
  margin: 3px 0 0;

  color: var(--muted);
  font-size: 11px;
}

/* Individual detail cards */

.modal-detail-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.modal-detail {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;

  padding: 15px 16px;

  border: 1px solid var(--line);
  border-radius: 11px;

  background: var(--surface-soft);
}

.modal-detail-wide {
  grid-column: 1 / -1;
}

.modal-detail-label {
  color: var(--muted-light);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}

.modal-detail-value {
  color: var(--ink);
  font-size: 13px;
  font-weight: 700;
  line-height: 1.6;
  overflow-wrap: anywhere;
}

/* Modal footer */

.company-modal-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;

  padding: 16px 28px;

  border-top: 1px solid var(--line);
  background: var(--surface);
}

.modal-source-info {
  display: flex;
  align-items: center;
  gap: 8px;

  min-width: 0;

  color: var(--muted);
  font-size: 11px;
  overflow-wrap: anywhere;
}

.modal-source-info strong {
  color: var(--ink-secondary);
  font-weight: 700;
}

.modal-source-dot {
  width: 7px;
  height: 7px;
  flex: 0 0 auto;

  border-radius: 50%;
  background: var(--green);
}

.modal-done-button {
  min-height: 38px;
  padding: 0 17px;

  border: 0;
  border-radius: 9px;

  color: #ffffff;
  background: var(--accent);

  font-size: 12px;
  font-weight: 700;

  cursor: pointer;
  transition: background 0.18s ease;
}

.modal-done-button:hover {
  background: var(--accent-dark);
}

/* =========================================
   MODAL RESPONSIVE DESIGN
========================================= */

@media (max-width: 600px) {

  .company-modal {
    width: calc(100% - 20px);
    max-height: 92vh;
    max-height: 92dvh;

    border-radius: 16px;
  }

  .company-modal-shell {
    max-height: 92vh;
    max-height: 92dvh;
  }

  .company-modal-header {
    padding: 19px 17px 17px;
    gap: 12px;
  }

  .company-modal-header h2 {
    font-size: 20px;
  }

  .modal-close {
    width: 34px;
    height: 34px;
  }

  .company-modal-content {
    padding: 19px 16px 23px;
  }

  .modal-detail-grid {
    grid-template-columns: 1fr;
    gap: 9px;
  }

  .modal-detail-wide {
    grid-column: auto;
  }

  .modal-detail {
    padding: 13px 14px;
  }

  .company-modal-footer {
    padding: 14px 16px;
    align-items: flex-start;
    flex-direction: column;
  }

  .modal-done-button {
    width: 100%;
  }

  .modal-source-info {
    max-width: 100%;
  }

}

/* Small phones */

@media (max-width: 390px) {

  .company-modal {
    width: calc(100% - 14px);
  }

  .company-modal-header {
    padding: 17px 14px;
  }

  .company-modal-content {
    padding: 17px 13px 20px;
  }

  .company-modal-footer {
    padding: 13px;
  }

}

/* Reduced motion accessibility */

@media (prefers-reduced-motion: reduce) {

  .company-modal[open] {
    animation: none;
  }

  .faq-item,
  .company-card {
    transition: none;
  }

}
```

### Dark mode support

You do not need separate dark-mode colors for this modal. It uses the CSS variables already defined in your theme.

Your existing theme toggle will automatically update the modal background, text, borders, buttons and detail cards, even while the modal is open.

---

## 5\. Expected modal appearance

Here is an illustration of the intended design and layout.

(COMPANY PROFILE)

# Aurora Cloud Technologies Private Limited

Company Number: U72900MH2018PTC312456

(Active)

---

01 **Company Identity**

Current company name

**Aurora Cloud Technologies Private Limited**

Previous company name

**Aurora Softwares Pvt Ltd**

---

02 **Registration Details**

Company number

**U72900MH2018PTC312456**

Registered state

**Maharashtra**

Incorporation date

**12 Apr 2018**

Company status

**Active**

---

03 **Financial Information**

Paid-up capital

# ₹2,50,00,000

---

Source: companies.csv (Close details)

This is a visual illustration using sample data. Your actual modal will populate dynamically from the selected company record.

## 6\. Final testing checklist

After saving all three files, refresh your website using `Ctrl + Shift + R`\.

Test the following\:

| Test | Expected result |  
|--------|--------|  
| Click company card | Modal opens |  
| Click company name | Modal opens |  
| Click previous company name | Modal opens |  
| Click company number area | Modal opens |  
| Click copy icon | Copies number without opening modal |  
| Click X button | Modal closes |  
| Click Close details | Modal closes |  
| Click outside modal | Modal closes |  
| Press Esc | Modal closes |  
| Press Enter on focused card | Modal opens |  
| Open modal in dark mode | Dark colors applied |  
| Open modal on phone | Content fits screen and scrolls |  
| Use Search and filters | Existing functionality unchanged |

**One important data note\:** The modal displays all seven fields currently mapped by your CSV parser. Extra CSV columns not mapped by the existing parser will not appear automatically.

### Files you need to modify

**index.html**

Add the modal structure.

(Update)

---

**script.js**

Generate company details and handle card clicks and modal closing.

(Update)

---

**style.css**

Style the modal for desktop, mobile and dark mode.

(Update)

No additional npm packages or dependencies are required.

---
