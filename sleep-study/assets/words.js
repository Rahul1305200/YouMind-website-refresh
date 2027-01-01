// Every word of the demo: [English, Indonesian]. The language comes from <html lang>. make_review.py turns this list into the file for the native reader.
var WORDS = {
	// 1. Welcome
	title: ['Sleep study | Soerojo Hospital and YouMind', 'Penelitian tidur | Rumah Sakit Soerojo dan YouMind'],
	hospital: ['Soerojo Hospital', 'Rumah Sakit Soerojo'],
	welcome: ['Welcome', 'Selamat datang'],
	study: ['You are taking part in a sleep study.', 'Anda sedang mengikuti penelitian tentang tidur.'],
	code: ['Enter your study code', 'Masukkan kode penelitian Anda'],
	start: ['Start', 'Mulai'],
	// 2. Consent
	consent: ['Your consent', 'Persetujuan Anda'],
	explained: ['The study team has explained the study to you.', 'Tim peneliti telah menjelaskan penelitian ini kepada Anda.'],
	signed: ['I have signed the consent form with the study team', 'Saya telah menandatangani formulir persetujuan bersama tim peneliti'],
	// 3. Starting questions
	count: ['Question {n} of {all}', 'Pertanyaan {n} dari {all}'],
	q1: ['Thinking about the past 7 nights, how well did you sleep overall?', 'Selama 7 malam terakhir, seberapa baik tidur Anda secara keseluruhan?'],
	q1low: ['very badly', 'sangat buruk'],
	q1high: ['very well', 'sangat baik'],
	q2: ['Thinking about the past 7 days, how stressed did you feel overall?', 'Selama 7 hari terakhir, seberapa stres Anda secara keseluruhan?'],
	q2low: ['not at all', 'tidak stres sama sekali'],
	q2high: ['extremely', 'luar biasa stres'],
	q3: ['Thinking about the past 7 days, how was your energy during the day overall?', 'Selama 7 hari terakhir, bagaimana tingkat energi Anda di siang hari secara keseluruhan?'],
	q3low: ['very low', 'sangat rendah'],
	q3high: ['very high', 'sangat tinggi'],
	q4: ['On how many of the past 7 nights did it take you more than 30 minutes to fall asleep?', 'Dalam 7 malam terakhir, berapa malam Anda membutuhkan lebih dari 30 menit untuk tertidur?'],
	q5: ['On how many of the past 7 nights did you wake in the night and struggle to get back to sleep?', 'Dalam 7 malam terakhir, berapa malam Anda terbangun di malam hari dan sulit tidur kembali?'],
	q6: ['On how many of the past 7 nights did you sleep less than 7 hours?', 'Dalam 7 malam terakhir, berapa malam Anda tidur kurang dari 7 jam?'],
	q7: ['On how many of the past 7 days did you feel you had more to deal with than you could manage?', 'Dalam 7 hari terakhir, berapa hari Anda merasa harus menghadapi lebih banyak hal daripada yang sanggup Anda tangani?'],
	q8: ['On how many of the past 7 days did you find it hard to switch off at the end of the day?', 'Dalam 7 hari terakhir, berapa hari Anda merasa sulit menenangkan pikiran di penghujung hari?'],
	q9: ['On how many of the past 7 days did you notice tension in your body, such as tight shoulders, a clenched jaw or shallow breathing?', 'Dalam 7 hari terakhir, berapa hari Anda merasakan ketegangan di tubuh, seperti bahu kaku, rahang mengatup kencang, atau napas dangkal?'],
	q10: ['On how many of the past 7 days did stress make it hard to concentrate?', 'Dalam 7 hari terakhir, berapa hari stres membuat Anda sulit berkonsentrasi?'],
	none: ['None', 'Tidak ada'],
	// 4, 6. Calm question
	calm: ['How calm do you feel right now?', 'Seberapa tenang perasaan Anda saat ini?'],
	before: ['Before you listen', 'Sebelum mendengarkan'],
	after: ['After listening', 'Setelah mendengarkan'],
	calmlow: ['Not calm', 'Tidak tenang'],
	calmhigh: ['Very calm', 'Sangat tenang'],
	// 5. The player
	sound: ['Your sleep sound', 'Suara pengantar tidur Anda'],
	ready: ['Put on your headphones and press play.', 'Pasang headphone Anda, lalu tekan tombol putar.'],
	loading: ['The sound is loading.', 'Suara sedang dimuat.'],
	playing: ['Lie back and close your eyes.', 'Berbaringlah dan pejamkan mata Anda.'],
	paused: ['Paused. Press play to go on.', 'Dijeda. Tekan tombol putar untuk melanjutkan.'],
	done: ['The sound has ended.', 'Suara telah selesai.'],
	error: ['The sound did not load. Check your connection and press play again.', 'Suara tidak dapat dimuat. Periksa koneksi internet Anda, lalu tekan tombol putar lagi.'],
	care: ['Listen at a comfortable volume. Never while driving or doing anything that needs full attention.', 'Dengarkan dengan volume yang nyaman. Jangan pernah mendengarkan saat mengemudi atau melakukan kegiatan yang membutuhkan perhatian penuh.'],
	listened: ['I have listened', 'Saya sudah mendengarkan'],
	// 7. The morning diary
	morning: ['Good morning', 'Selamat pagi'],
	bed: ['I went to bed at', 'Saya naik ke tempat tidur pukul'],
	asleep: ['I fell asleep after', 'Saya tertidur setelah'],
	min: ['{n} min', '{n} menit'],
	awake: ['I woke up in the night', 'Saya terbangun di malam hari'],
	times: ['How many times?', 'Berapa kali?'],
	up: ['I got up at', 'Saya bangun dari tempat tidur pukul'],
	rating: ['How well did you sleep?', 'Seberapa baik tidur Anda?'],
	ratinglow: ['Very badly', 'Sangat buruk'],
	ratinghigh: ['Very well', 'Sangat baik'],
	// 8. Thank you
	thanks: ['Thank you', 'Terima kasih'],
	today: ['That is all for today.', 'Sekian untuk hari ini.'],
	again: ['Start the demo again', 'Mulai demo dari awal'],
	// On every screen
	next: ['Next', 'Lanjut'],
	finish: ['Done', 'Selesai'],
	help: ['Need help?', 'Butuh bantuan?'],
	phone: ['[clinic phone number]', '[nomor telepon klinik]'],
	// Read aloud by the phone for blind people, or shown when something is off
	back: ['Back', 'Kembali'],
	progress: ['Your progress', 'Kemajuan Anda'],
	play: ['Play', 'Putar'],
	pause: ['Pause', 'Jeda'],
	position: ['Position in the sound', 'Posisi suara'],
	noscript: ['Please switch on JavaScript to see this demo.', 'Aktifkan JavaScript untuk melihat demo ini.'],
	silent: ['This preview has no sound yet.', 'Pratinjau ini belum memiliki suara.']
};
var LANG = document.documentElement.lang === 'en' ? 0 : 1, T = function (k, v) { var s = WORDS[k][LANG]; for (var x in v || {}) s = s.replace('{' + x + '}', v[x]); return s; };
var ROOT = document.currentScript.src.replace(/assets\/words\.js.*$/, '');      // the sound and the pictures are shared by both languages
