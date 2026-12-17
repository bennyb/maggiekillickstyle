(function() {
	var Maggie = {

		init: function(config){

			this.config = config;

			$('.slideshow').cycle({
                fx: 'fade',
                speed: this.config.speed,
                paused: true,
                slides: '> div'
        	});

			this.cycleElems = $('.slideshow');
			this.item1 = 0;
			this.item2 = 0;

			

			this.faqvideos = $('.faqvideo');
			this.faqs = $('article.faq');

			this.articleCopy = $('#wrapper article .copy');


			this.bindEvents();
			this.cycleItems();

			// this.blogposts = $('.blogContent');
			// this.blogs = $('article.blog');
			
			
		},

		bindEvents: function() {
			var self = Maggie;
			self.generateRandom();
			$( '.slideshow' ).on( 'cycle-after', function( event, opts ) {
			    self.cycleItems()
			});

			$('.servicesTpl').on('click','article', self.openServicelink)
			$('article.blog').on('click', self.openBlog)

			$('#mobilemenu-btn').on('click', self.expandNav)

			$('.faq').on('click', self.displayVideo);
			$(".fancybox").fancybox({
				marging:  [150, 20, 20, 20],
			    helpers : {
			        overlay : {
			            locked : false // try changing to true and scrolling around the page
			        }
			    }
			});
			$(".contactForm").fancybox({
				href: '#contact_fancybox2',
				type: 'inline'
			});

			$('#sub_nav').on('click', '.open_sub', self.expandSubNav);


			if(self.articleCopy.length >= 0) {
				self.resizeArticleCopy();
			}

			


			// $('.blog').on('click', self.displayPost);


			// setTimeout(self.cycleItems, self.config.delay);

		},

		openServicelink: function(){
			
			var url = $(this).find('.serviceLink').attr('href');

			if (url){

				window.location = url;
			}


		},

		openBlog: function(){
			
			var url = $(this).find("a:last-of-type").attr('href');

			if (url){
				window.location = url;
			}

		},

		resizeArticleCopy: function() {
			var self = Maggie;

			self.articleCopy.each(function () {
				var img = self.articleCopy.parent().find('img');

				var copy = $(this);

				if (copy.height() < img.height()){

					copy.css({
						'min-height': img.height()
					})
				}

				// console.log(img.height());


			})




		},

		expandNav: function(e) {
			e.preventDefault();

			$('header nav').slideToggle("slow", function(){
				 if(!$(this).is(':visible')) $(this).removeAttr('style');
			});


		},
		expandSubNav: function(e) {
			e.preventDefault();

			$(this).parent().toggleClass('open');


		},
		displayPost: function(){

				var self = Maggie;
				var elem = $(this);
				


				self.blogposts.slideUp('slow');

				if (elem.hasClass('active')){

					elem.removeClass('active');
				} else {
					self.blogs.removeClass('active')
					elem.addClass('active');

					elem.find('.blogContent').slideToggle('slow', function(){
						
					});


				}

		},

		displayVideo: function(){

				var self = Maggie;
				var elem = $(this);
				self.faqvideos.slideUp('slow');

				if (elem.hasClass('active')){

					elem.removeClass('active');
				} else {
					self.faqs.removeClass('active')
					elem.addClass('active');

					elem.find('.faqvideo').slideToggle('slow', function(){
						


						self.scrollBody(elem.offset().top)
					});


				}

		},

		scrollBody: function(pos){


			$('html, body').animate({
				scrollTop: pos
			}, 1000);
			



		},

		generateRandom: function() {
			var self = Maggie;
			self.item2=Math.floor(Math.random()*4);

		while (self.item2 == self.item1)
			{
			   self.item2=Math.floor(Math.random()*4);
			}


			self.item1 = self.item2;

			
		},

		cycleItems: function() {

			var self = Maggie;
			self.generateRandom();
			var set = self.cycleElems.filter(function( index ) {
    					return index === self.item1;
  					})
				set.cycle('next');
				
				// setTimeout(self.cycleItems, self.config.delay);
		}

	};

	Maggie.init({
		speed: 1500,
		delay: 500


	})

})();