import multer from 'multer';

const storage = multer.memoryStorage();
const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, callback) => {
        if (file.mimetype !== 'application/pdf') {
            callback(new Error('Resume must be a PDF file.'));
            return;
        }
        callback(null, true);
    }
});

export const singleUpload = upload.single("file");