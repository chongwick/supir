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
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
def __opaque(scope, text)
    eval(text, scope)
rescue SyntaxError
    nil
end
v20 = nil
v1 = 0
v18 = 2
v4 = (1.."")
v13 = v18.each(&v4)
def twice()
    v16 = yield(1)
    v18 = yield(2)
    return v18
end
return
v20 = proc do |v21|
    v5 = proc do |v6|
        while true
            v56 = 5
            v56 = (v56 - v20)
            nxt_5 = true
            break
            puts(v56)
            v62 = nil
            v61 = (v62 > 0 rescue __js_op(:>, v62, 0))
            break unless v61
        end
        if nxt_5
            nxt_5 = false
            next
        end
        return
        v1 = (720 + v6)
    end
    v8 = ((-Float::INFINITY) == 2)
    if v8
        next
        next 0
    end
    v22 = (v21 * v18)
    next v22
end
v24 = twice(&"")
puts(v24)
v26 = :ok?
puts(v26)
puts("")
v32 = ((-Float::INFINITY)..."f")
puts(v32)
seq_scope ||= binding
v34 = __opaque(seq_scope, "BEGIN { }")
