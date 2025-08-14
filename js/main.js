$(document).ready(function(){
    $('#telefone').mask('(00) 00000-0000')
})

$('form').validate({

    rules:{
        nome:{
            required:true
        },
        email:{
            required:true,
            email:true
        },
        mensagem: {
            required:true
        },
        telefone:{
            required:false
        }
    },
    messages:{
        nome: 'Por favor, insira o seu nome',
        email: 'Por favor, insira seu E-mail',
        mensagem:'Por favor digite sua mensagem para falar conosco!'   
    },
        submitHandler: function(form, evento){
            console.log(form)
            $('#success').text("Obrigado por entrar em contato, recebemos seu formulário e vamos o responder em breve!")
            $('#success').removeClass('d-none')
            $('#alerta').addClass('d-none')
        },
        invalidHandler: function(evento, validador){
            let camposIncorretos = validador.numberOfInvalids()
            if(camposIncorretos)
            $('#alerta').removeClass('d-none')
            $('#alerta').text(`Existem ${camposIncorretos} campos incorretos. Preencha-os corretamente para falar`)
            $('#success').addClass('d-none')
        }   
})

window.__smoothScroll = new SmoothScroll('a[href*="#"]', { speed: 400, speedAsDuration: true });

$(function () {
  var phoneMaskBehavior = function (val) {
    var digits = val.replace(/\D/g, "");
    return digits.length === 11 ? "(00) 00000-0000" : "(00) 0000-00009";
  };
  var phoneOptions = {
    onKeyPress: function (val, e, field, options) {
      field.mask(phoneMaskBehavior.apply({}, arguments), options);
    }
  };
  $("#telefone").mask(phoneMaskBehavior, phoneOptions);

  $("#nome").on("input", function () {
    var limpo = $(this).val().replace(/[^A-Za-zÀ-ÖØ-öø-ÿ\s']/g, "");
    if ($(this).val() !== limpo) $(this).val(limpo);
  });

  $.validator.addMethod("apenasLetras", function (value, element) {
    return this.optional(element) || /^[A-Za-zÀ-ÖØ-öø-ÿ\s']+$/.test(value);
  }, "Use apenas letras.");

  $("#form-contato").validate({
    errorClass: "is-invalid",
    validClass: "is-valid",
    errorElement: "div",
    errorPlacement: function (error, element) {
      error.addClass("invalid-feedback");
      if (element.parent(".input-group").length) {
        error.insertAfter(element.parent());
      } else {
        error.insertAfter(element);
      }
    },
    highlight: function (element) {
      $(element).addClass("is-invalid").removeClass("is-valid");
    },
    unhighlight: function (element) {
      $(element).removeClass("is-invalid").addClass("is-valid");
    },
    rules: {
      nome: { required: true, minlength: 3, apenasLetras: true },
      email: { required: true, email: true },
      telefone: { required: true, minlength: 14 },
      mensagem: { required: true, minlength: 10 }
    },
    messages: {
      nome: {
        required: "Informe seu nome.",
        minlength: "Mínimo de 3 caracteres."
      },
      email: {
        required: "Informe seu e-mail.",
        email: "Informe um e-mail válido."
      },
      telefone: {
        required: "Informe seu telefone.",
        minlength: "Telefone incompleto."
      },
      mensagem: {
        required: "Escreva sua mensagem.",
        minlength: "Mínimo de 10 caracteres."
      }
    },
    submitHandler: function (form, event) {
      event.preventDefault();

      $("#alerta").addClass("d-none").text("");
      $("#success").removeClass("d-none").text("Mensagem enviada com sucesso! Entraremos em contato em breve.");

      form.reset();
      $(form).find(".is-valid").removeClass("is-valid");
      $(form).find(".is-invalid").removeClass("is-invalid");
      $("#telefone").mask(phoneMaskBehavior, phoneOptions);
    },
    invalidHandler: function () {
      $("#success").addClass("d-none").text("");
      $("#alerta").removeClass("d-none").text("Verifique os campos destacados e tente novamente.");
    }
  });
});
