def __local(scope, name)
    scope.local_variable_defined?(name) ? scope.local_variable_get(name) : nil
end
def __opaque(scope, text)
    eval(text, scope)
rescue SyntaxError
    nil
end
v1 = 4
seq_scope ||= binding
seq_scope.local_variable_set(:x, v1)
v2 = __opaque(seq_scope, "x += 1\n" \
    "y = \"\#{x}!\"\n")
v1 = seq_scope.local_variable_get(:x)
v3 = __local((seq_scope ||= binding), :y)
puts(v1, v3)
def broken()
    seq_scope ||= binding
v6 = __opaque(seq_scope, "class (((")
    seq_scope ||= binding
v7 = __opaque(seq_scope, "X = 1; break; retry")
    return "fine"
end
v10 = broken()
puts(v10)
