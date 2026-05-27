import QRCode from 'qrcode';

const generateQRCode = async (ticketID)=>{
    try {
        const qrCode = QRCode.toDataURL(ticketID);
        return qrCode;
    } catch (error) {
        throw new Error("QR Code generation failed!");
    }
}
export default generateQRCode;