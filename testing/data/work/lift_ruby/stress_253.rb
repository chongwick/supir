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
def __invoke(value, ...)
    value.respond_to?(:call) ? value.call(...) : nil
end
v1 = 0
begin
    v10 = 0
    v10 += 1
    while true
        while true
            v32 = 0
            v7 = 2
            v27 = (v32 == v7)
            if v27
                redo
            end
            v14 = (v10 < 3 rescue __php_op(:<, v10, 3))
            break unless v14
            v24 = nil
            v21 = StandardError.new(v24)
            v21 += 1
        end
        v21 = StandardError.new(v24)
        v33 = ->(v35) do
            v32 = (v32 + v35 rescue __js_op(:+, v32, v35))
            return v7
        end
        v43 = v33.call(2)
        puts(v43)
        v31 = nil
        v38 = (v21 + v31 rescue __js_op(:+, v21, v31))
        if __js_true(v38)
            v35 = nil
            v40 = __invoke(3, v35)
        end
        v18 = (v33 < 3)
        break unless v18
        v2 = 0
        v1 = (v1 + v2 rescue __js_op(:+, v1, v2))
        v7 = 2
        return
        v1 = (v1 + 1 rescue __num(v1) + 1)
    end
    v14 = (v10 < 3 rescue __php_op(:<, v10, 3))
    if v14
        v21 = StandardError.new(v24)
        raise(v21)
        return
    end
rescue StandardError => v51
end
v2 = 0
v14 = (0 < 3)
puts(v1, v14)
