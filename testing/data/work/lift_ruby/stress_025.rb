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
def __opaque(scope, text)
    eval(text, scope)
rescue SyntaxError
    nil
end
v4 = nil
v1 = 0
v2 = 0
while __js_try(:<, v2, (v4 = 10))
    seq_scope ||= binding
v52 = __opaque(seq_scope, "BEGIN { }")
    v8 = v2
    v2 = (v2 + 1 rescue __num(v2) + 1)
    v15 = (v8.respond_to?(:call) ? v8.call() : nil)
    v1 = (v15 + v52 rescue __js_op(:+, v15, v52))
    v7 = v1
    v38 = proc do |v39|
        v23 = nil
        v12 = ->(*) do
            return 1
            return
        end
        next v12
        Object.define_method(:f_11) do |*|
            v12 = ->(*) do
                return 1
                return
            end
            v10 = 5
            return v15
        end
        v23 = proc do |v24|
            if v4
                next 0
            end
            v19 = (nil + v23)
        end
    end
end
puts(v1, v7)
