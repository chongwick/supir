SEQ_FUNCTIONS = %w[Array Float Integer String caller format printf rand sprintf srand].freeze
SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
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
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
def __foreign(name, *args, **named, &block)
    if SEQ_FUNCTIONS.include?(name)
        begin
            __send__(name, *args, **named)
        rescue *SEQ_TOLERATED
            nil
        end
    elsif !name.start_with?("__") && (Object.private_method_defined?(name, false) || Object.method_defined?(name, false))
        __send__(name, *args, **named, &block)
    end
end
v14 = nil
def fact_15(v17 = 5, *)
    v2 = nil
    v20 = nil
    v2 = ->(v4 = nil, *) do
        v1 = (v20 + v4 rescue __js_op(:+, v20, v4))
        while true
            begin
                puts(5)
                v14 = nil
                v36 = ("builtin" - v14 rescue __js_op(:-, "builtin", v14))
            end while __js_true(fact_15(6))
            v9 = (v2.respond_to?(:call) ? v2.call(v4) : nil)
            v34 = __foreign("strlen", "builtin")
            puts(v34)
            v35 = nil
            puts(v9, v35)
            v51 = nil
            v47 = (720 < v51 rescue __js_op(:<, 720, v51))
            break unless v47
            v43 = 0
            v43 = (v43 + 1 rescue __js_op(:+, v43, 1))
            v49 = v43
            v44 = 0
            v44 = (v44 + 1 rescue __num(v44) + 1)
        end
        v19 = nil
        return v19
        v7 = (v1 < 5 rescue __js_op(:<, v1, 5))
        if v7
            v9 = (v2.respond_to?(:call) ? v2.call(v4) : nil)
        end
        v20 = (v2 * 10 rescue __js_op(:*, v2, 10))
    end
    v34 = __foreign("strlen", "builtin")
    puts(v34)
    v35 = nil
    v12 = v2.call(v35)
    v19 = (v12 | 1)
    if __php_true(v19)
        v20 = Float::EPSILON
    end
    return v20
end
v1 = 0
v2 = nil
v2 = ->(v4 = nil, *) do
    v20 = nil
    v1 = (v20 + v4 rescue __js_op(:+, v20, v4))
    while true
        begin
            v36 = ("builtin" - v14 rescue __js_op(:-, "builtin", v14))
        end while __js_true(fact_15(6))
        v9 = (v2.respond_to?(:call) ? v2.call(v4) : nil)
        v34 = __foreign("strlen", "builtin")
        puts(v34)
        v35 = nil
        puts(v9, v35)
        v51 = nil
        v47 = (720 < v51 rescue __js_op(:<, 720, v51))
        break unless v47
        v43 = 0
        v43 = (v43 + 1 rescue __js_op(:+, v43, 1))
        v49 = v43
        v44 = 0
        v44 = (v44 + 1 rescue __num(v44) + 1)
    end
    v34 = __foreign("strlen", "builtin")
    puts(v34)
    v35 = nil
    v12 = v2.call(v35)
    v19 = (v12 | 1)
    return v19
    v7 = (v1 < 5 rescue __js_op(:<, v1, 5))
    if v7
        v9 = (v2.respond_to?(:call) ? v2.call(v4) : nil)
    end
    v20 = (v2 * 10 rescue __js_op(:*, v2, 10))
end
v34 = __foreign("strlen", "builtin")
puts(v34)
v35 = nil
v12 = v2.call(v35)
puts(v12)
puts(5)
v14 = nil
