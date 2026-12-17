// Avoid `console` errors in browsers that lack a console.
(function() {
    var method;
    var noop = function () {};
    var methods = [
        'assert', 'clear', 'count', 'debug', 'dir', 'dirxml', 'error',
        'exception', 'group', 'groupCollapsed', 'groupEnd', 'info', 'log',
        'markTimeline', 'profile', 'profileEnd', 'table', 'time', 'timeEnd',
        'timeStamp', 'trace', 'warn'
    ];
    var length = methods.length;
    var console = (window.console = window.console || {});

    while (length--) {
        method = methods[length];

        // Only stub undefined methods.
        if (!console[method]) {
            console[method] = noop;
        }
    }
}());

// Place any jQuery/helper plugins in here.

// Utility
if ( typeof Object.create !== 'function' ) {
    Object.create = function( obj ) {
        function F() {};
        F.prototype = obj;
        return new F();
    };
}

(function( $, window, document, undefined ) {
    var Tabs = {
        init: function( options, elem ) {
            var self = this;

            self.elem = elem;
            self.$elem = $( elem );

            self.options = $.extend( {}, $.fn.setupTabs.options, options );

            self.tabData = [];
            self.tabs = self.$elem.children(self.options.sections);
            self.tabLen = self.tabs.length;

            self.setupSections();

        },

        setupSections: function(){
            var self = this;

            //build 
            for (var i = 0; i < self.tabLen; i++) {
                x = self.tabs.eq(i);

                if (i == 0){
                        first = true
                    } else {
                        first = false
                    }
            self.tabData.push({
                    title: x.data('section-title'),
                    url: x.attr('id'),
                    class: first
 
                })
            }

            self.template = Handlebars.compile( $("#Handlebars-Template").html());
            self.tabs.hide();
            self.tabs.eq(0).show();

            self.tabNav = $(self.template(self.tabData));

            $(self.tabs[0]).before(self.tabNav);

            // self.tabNav = $('#contentWrapper .tabs');

            self.bindEvents();

        },

        bindEvents: function (){
            var self = this;

            self.tabNav.on('click', 'a', function(e){
                e.preventDefault();
                self.displaySection(this);
            })
        },

        displaySection: function(section) {
            var self =  this;
            var $this = $(section);
            var activeSection = $this.attr('href');

            self.tabs.hide();
            self.tabNav.find('li').removeClass('active');

            $(activeSection).show();
            $this.parent('li').addClass('active');

            console.log(activeSection)


        }
    };

    $.fn.setupTabs = function( options ) {
        return this.each(function() {
            var tabs = Object.create( Tabs );
            
            tabs.init( options, this );

            $.data( this, 'setupTabs', tabs );
        });
    };

    $.fn.setupTabs.options = {

    };

})( jQuery, window, document );


