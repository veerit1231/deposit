(function($) {
    $.fn.check_this = function() {
        // ค่า defaults ของ options 
//        var defaults = {
//            prefix: 'Hello',
//            suffix: 'wooooooooooooooooo'
//        };
        // extend ค่าจากภายนอกเข้ามา ถ้าเป็นชื่อเดียวกันจะถูก overwrite
       // var options = $.extend();
  		//var options = $.extend({}, $.defaults, options || {});
        // คำสั่ง this.each(function() หมายถึงว่า วิ่งไปทุกตัวที่ถูกส่งค่า เช่น เรากำหนดให้ p tag ใช้ plugin ก็จะค่อยๆ วิ่งไปทีละ line
		return this.each(function(i) {	//	loop ตาม selectors
			$(this).click(function(){
				var class_this = $(this).attr('class');
				var id_this = $(this).attr("id",$(this).attr('class')+i).attr('id');
				$('input[class='+class_this+']:not[id!='+id_this+']').each(	function()	{this.checked=false;	});
			});
        });
    }
	
    $.fn.check_all = function() {
		return this.each(function() {	//	loop ตาม selectors
			$(this).click(function(){
				var class_this = $(this).attr('class');
				if(this.checked)
					$('input[class='+class_this+']').each(	function()	{ this.checked=true;	});
				else
					$('input[class='+class_this+']').each(	function()	{ this.checked=false;	});
			});
        });
    }
	
})(jQuery);