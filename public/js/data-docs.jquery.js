// Utility
if ( typeof Object.create !== 'function' ) {
	Object.create = function( obj ) {
		function F() {};
		F.prototype = obj;
		return new F();
	};
}

(function( $, window, document, undefined ) {
	var Docs = {
		init: function( options, elem ) {
			var self = this;

			self.elem = elem;
			self.$elem = $( elem );

			self.options = $.extend( {}, $.fn.queryTwitter.options, options );

		},

		build: function() {
			
		}
	};

	$.fn.dataDocs = function( options ) {
		return this.each(function() {
			var docs = Object.create( Docs );
			
			docs.init( options, this );

			$.data( this, 'dataDocs', docs );
		});
	};

	$.fn.dataDocs.options = {
		name: 'BEN'
	};

})( jQuery, window, document );
