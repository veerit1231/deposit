(function($) {
    $.fn.alertme = function(options) {
        // ค่า defaults ของ options 
        var defaults = {
            prefix: 'Hello',
            suffix: 'wooooooooooooooooo'
        };
        // extend ค่าจากภายนอกเข้ามา ถ้าเป็นชื่อเดียวกันจะถูก overwrite
        var options = $.extend(defaults, options);
  		var options = $.extend({}, $.defaults, options || {});
        // คำสั่ง this.each(function() หมายถึงว่า วิ่งไปทุกตัวที่ถูกส่งค่า เช่น เรากำหนดให้ p tag ใช้ plugin ก็จะค่อยๆ วิ่งไปทีละ line
        return this.each(function() {
            // obj เก็บค่า tag ที่ถูกเรียกใช้ plugin
            obj = $(this);
            // ตรงส่วนนี้จะกำหนดว่า ทุกครั้งที tag ถูก click จะ alert ค่าตัวเอง พร้อมทั้ง prefix และ suffix
            obj.click(function() {
                alert( options.prefix + ' ' + obj.text() + ' ' + options.suffix );
                return false;
            });     
        });
    }
})(jQuery);