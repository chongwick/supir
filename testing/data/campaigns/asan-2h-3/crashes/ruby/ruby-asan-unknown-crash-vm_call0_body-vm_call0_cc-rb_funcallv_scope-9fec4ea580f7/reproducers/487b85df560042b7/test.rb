def __opaque(scope, text)
    eval(text, scope)
rescue SyntaxError
    nil
end
v11 = Ractor.new() do
    v42 = Object.new()
    begin
        seq_scope ||= binding
seq_scope.local_variable_set(:obj, v42)
v44 = __opaque(seq_scope, "case obj\n" \
    "        in Object[a: 1]\n" \
    "        end")
v42 = seq_scope.local_variable_get(:obj)
    rescue StandardError => v46
    end
    v6 = Thread.new() do
        v59 = :remove_const
        v60 = :ModuleSpecs_CS1
        v61 = Object.send(v59, v60)
    end
    v13 = Object.new()
    begin
        seq_scope ||= binding
seq_scope.local_variable_set(:obj, v13)
v16 = __opaque(seq_scope, "case obj\n" \
    "        in Object[a: 1]\n" \
    "        end")
v13 = seq_scope.local_variable_get(:obj)
    rescue StandardError => v18
    end
    v8 = sleep(false)
    next (-Float::INFINITY)
end
v12 = v11.value()
