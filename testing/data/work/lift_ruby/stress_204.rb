def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
def __num(value)
    case value
    when Integer, Float then value
    when true then 1
    when String
        value = value[0, 64]
        value.include?(".") ? value.to_f : value.to_i
    else 0
    end
end
def __math(op, left, right)
    if %i[& | ^ << >>].include?(op)
        left = __to_i(left)
        right = __to_i(right)
        right &= 31 if op == :<< || op == :>>
    end
    left.public_send(op, right)
end
def __js_op(op, left, right)
    plain = [left, right].all? { |value| Numeric === value || value.nil? || value == true || value == false }
    return "#{left}#{right}" if op == :+ && !plain
    return false if %i[< <= > >=].include?(op) && (left.nil? || right.nil?)
    left = __num(left)
    right = __num(right)
    left = left.to_f if op == :/ || op == :% || op == :**
    __math(op, left, right)
rescue StandardError
    0
end
def __php_op(op, left, right)
    return right.merge(left) if op == :+ && Hash === left && Hash === right
    __math(op, __num(left), __num(right))
rescue ZeroDivisionError
    raise
rescue StandardError
    0
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
def __values(object)
    case object
    when nil then []
    when Hash then object.values
    when Array then object.dup
    when String then object.chars
    else object.respond_to?(:each) ? object : object.instance_variables.map { |name| object.instance_variable_get(name) }
    end
end
def __opaque(scope, text)
    eval(text, scope)
rescue SyntaxError
    nil
end
v56 = nil
def twice()
    v3 = 0
    v5 = ("f" < 0 rescue __js_op(:<, "f", 0))
    v8 = (v3 % v5 rescue __js_op(:%, v3, v5))
    v28 = yield(v8)
    v30 = yield(2)
    return v30
end
v1 = 0
v3 = 0
while true
    v18 = nil
    v20 = (v18 == method(:twice))
    if v20
        v5 = ("f" < 0 rescue __js_op(:<, "f", 0))
        v8 = (v3 % v5 rescue __js_op(:%, v3, v5))
        if __js_true(v8)
            next
            v40 = /^a.*z$/m
            puts(v40)
            v41 = nil
            for v87 in __values(v41)
                v87 = (v87 + 1 rescue __php_op(:+, v87, 1))
                nxt_2 = true
                break
            end
            if nxt_2
                nxt_2 = false
                next
            end
            next
        end
        v40 = /^a.*z$/m
        next
    end
    redo
    while __python_try(:<, (v56 = 0), 5)
        v84 = nil
        v81 = [3]
        v50 = [10, 20, v81]
        v66 = v50[1]
        v13 = (v66 + 30)
        puts(v84, v13)
        v94 = nil
        v16 = (1..4)
        v61 = (v94 == v16)
        if v61
            redo
            break
        end
        v56 = (v56 + 1 rescue __num(v56) + 1)
    end
    puts(20)
    v12 = nil
    break unless __js_true(v12)
    while true
    v1 = (v1 + 1 rescue __js_op(:+, v1, 1))
    break
    end
    (v3 = (v3 + 1 rescue __num(v3) + 1))
end
seq_scope ||= binding
v46 = __opaque(seq_scope, "BEGIN { }")
v89 = (v46 == 2)
if v89
end
puts(20)
v12 = nil
