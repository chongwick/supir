def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
def __js_and(left, right)
    __js_true(left) ? right : left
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
def __js_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __js_op(op, left, right)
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
v1 = Float::MAX
return
Object.define_method(:f_2) do |*|
    v3 = ->(*) do
        return v1
        return
    end
    return
    v55 = 0
    while true
        v28 = 2
        v17 = v28
        v28 = (v28 + 1 rescue __num(v28) + 1)
        break unless __js_true(v17)
        while true
        v60 = __js_try(:%, 2, (-Float::INFINITY))
        if __js_true(v60)
            break
            redo
        end
        v53 = ""
        v53 = __js_and(v53, v55)
        v45 = nil
        if __js_true(v45)
            break
        end
        break
        end
        (v55 = (v55 + 1 rescue __num(v55) + 1))
    end
    v1 = 5
    v6 = __invoke(6)
    return v6
end
v8 = f_2()
v14 = (0 < 10)
puts(v14)
