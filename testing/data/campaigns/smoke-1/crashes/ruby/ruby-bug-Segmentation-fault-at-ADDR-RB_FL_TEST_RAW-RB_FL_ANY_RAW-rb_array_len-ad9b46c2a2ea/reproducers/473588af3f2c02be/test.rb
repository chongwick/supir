def __opaque(scope, text)
    eval(text, scope)
rescue SyntaxError
    nil
end
begin
    v2 = "1.0"
    v32 = (-4611686018427387903)
    seq_scope ||= binding
seq_scope.local_variable_set(:a, v32)
v3 = __opaque(seq_scope, "def a.foo; end")
v32 = seq_scope.local_variable_get(:a)
rescue StandardError => v5
    v33 = proc do
        v34 = Class.new()
        v35 = :"@@cv"
        v54 = Fiber.new() do
            v51 = Fiber.current()
            v52 = v51.inspect()
            next v52
        end
        v55 = v54.resume()
        v37 = v34.class_variable_set(v35, v55)
        v38 = :"@@cv"
        v39 = v34.class_variable_get(v38)
        next v39
    end
end
begin
    v2 = Float::INFINITY
    seq_scope ||= binding
seq_scope.local_variable_set(:a, v2)
v8 = __opaque(seq_scope, "def a.foo; end")
v2 = seq_scope.local_variable_get(:a)
rescue StandardError => v10
    seq_scope ||= binding
v56 = __opaque(seq_scope, "Module.new do\n" \
    "      def first(new_self) = new_self.instance_eval(\"super()\")\n" \
    "    end")
    begin
        v58 = :first
        v59 = v56.instance_method(v58)
        v60 = []
        v62 = v59.bind_call(v60, 0)
    rescue StandardError => v64
    end
end
