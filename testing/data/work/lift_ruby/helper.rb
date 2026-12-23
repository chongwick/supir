def __opaque(scope, text)
    eval(text, scope)
rescue SyntaxError
    nil
end